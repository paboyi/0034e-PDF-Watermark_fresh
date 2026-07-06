import Express, { Application, Request, Response } from 'express';
import cors from 'cors';
import MySQL, { Pool, RowDataPacket } from 'mysql2';
import { v4 } from 'uuid';
import { PDFDocument, rgb, PDFFont, StandardFonts, degrees } from 'pdf-lib';
import fontkit from '@pdf-lib/fontkit';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface PdfFormat {
  [key: string]: any;
}






// Watermark Helper 
// The original file on disk is NEVER modified. we work on an in-memory copy.
async function applyWatermarkToFirstPage(
  pdfPath: string,
  watermarkText: string,
  fontName: string,
  pagesToStamp: number[] = [0] // array represents pages to be stamped
): Promise<Uint8Array> {
  const existingPdfBytes = fs.readFileSync(pdfPath);
  const pdfDoc = await PDFDocument.load(existingPdfBytes);
  pdfDoc.registerFontkit(fontkit);


  // Load chosen font
  const fontsDir = path.resolve(__dirname, '../fonts');
  const fontPath = path.resolve(fontsDir, `${fontName}.ttf`);
  const fontBytes = fs.readFileSync(fontPath);
  const font = await pdfDoc.embedFont(fontBytes);

  const pages = pdfDoc.getPages();

  for (const pageIndex of pagesToStamp) {
    if (pageIndex >= pages.length) continue;
    const page = pages[pageIndex];
    const { width, height } = page.getSize();

    // Convert pixel measurements to points (1px = 0.75pt)
    // White box dimensions. portrait and landscape detected by aspect ratio
    const isLandscape = width > height;


    // 1 pixel = 0.75pt (pdf-lib calculates in points), aso Y is calculated from bottom not top, likewise the X-axis.
    // these measurements come from the 0_demo_size_{orientation}.png 
    // I created in affinity. Find these pngs hopefully in backend/images to see where values like 712.3 & 123 came from.

    /* 
    // Old dimensions - kept for future version altering
      const boxWidthPt  = 712.3 * 0.75;
      const boxHeightPt = isLandscape ? 123 * 0.75 : 124.4 * 0.75;
      const boxRightPt  = isLandscape ? 25.2 * 0.75 : 23.6 * 0.75;
      const boxBottomPt = isLandscape ? 23.3 * 0.75 : 22.7 * 0.75;
    */

    const boxWidthPt  = 255 * 0.75;
    const boxHeightPt = isLandscape ? 41 * 0.75 : 41 * 0.75;
    const boxRightPt  = isLandscape ? 11.5 * 0.75 : 11.5 * 0.75;
    const boxBottomPt = isLandscape ? 11 * 0.75 : 11 * 0.75;


    const boxX = width - boxRightPt - boxWidthPt;
    const boxY = boxBottomPt;

    // Draw white rounded background
    page.drawRectangle({
      x: boxX,
      y: boxY,
      width: boxWidthPt,
      height: boxHeightPt,
      color: rgb(1, 1, 1), // values between 1 & 0, divide original rgb by 255. useful for testing
      opacity: 1,
      // borderRadius: 8, /* pdf-lib's drawRectangle doesn't support borderRadius, Later i can Draw a rounded rectangle manually using drawSvgPath */
    });


    // Split text into max 2 lines by word (max 4 words per line)
    const words = watermarkText.trim().split(' ');
    const line1 = words.slice(0, 4).join(' ');
    const line2 = words.slice(4, 8).join(' ');
    const lines = line2 ? [line1, line2] : [line1];

    const fontSize = 12;
    const lineHeight = fontSize * 1.4;
    const totalTextHeight = lines.length * lineHeight;
    const startY = boxY + (boxHeightPt / 2) + (totalTextHeight / 2) - fontSize;

    for (let i = 0; i < lines.length; i++) {
      const lineWidth = font.widthOfTextAtSize(lines[i], fontSize);
      const textX = boxX + (boxWidthPt / 2) - (lineWidth / 2);
      const textY = startY - (i * lineHeight);

      page.drawText(lines[i], {
        x: textX,
        y: textY,
        size: fontSize,
        font,
        color: rgb(0, 0, 0),
        opacity: 1,
      });
    }
  }

  return pdfDoc.save();
}











class Server {
  private app: Application;
  private connection: Pool;

  constructor() {
    this.connection = MySQL.createPool({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,

      // Required for Aiven (it uses SSL)
      ...(process.env.DB_SSL_CA && {
        ssl: {
        rejectUnauthorized: true,
        ca: Buffer.from(process.env.DB_SSL_CA, 'base64').toString('utf-8'), // Aiven CA cert as env variable
      }}),

      // DB connection, createPool attributes
      waitForConnections: true,
      connectionLimit: 5,
      queueLimit: 0,
      enableKeepAlive: true,
    });

    this.connection.on('error', (err) => console.error('DB pool error:', err.message, err.code)); /*pool will reconnect automatically, this stops crashing and shows us the fault in log. see Render */

    this.connection.getConnection((err, conn) => {
      if (err) {
        console.error('DB connection failed:', err.message, err.code);
        return;
      }
      console.log('DB connected successfully');
      conn.release();
    });


    this.app = Express();
    this.app.use(cors({
      origin: [process.env.FRONTEND_URL ?? ''],
    }));
    this.app.use(Express.json());
    this.app.use(Express.static('images'));
    this.app.use('/fonts', Express.static(path.resolve(__dirname, '../fonts')));



    // PDFs are NOT statically served. They go through /download for watermarking
    this.app.get('/', (_req: Request, res: Response) => {
      res.send('PDF Watermarker API (is) running');
    });


    // Health Endpoint inclusion for UptimeRobot pings, to keep the backend alive on Render.
    this.app.get('/health', (_req: Request, res: Response) => {
      this.connection.query('SELECT 1', (err) => {
        if (err) return res.status(500).json({status: 'error', db: 'disconnected'});
        res.json({ status: 'ok' , db: 'connected'});
      });
    });



    this.app.get('/fonts', (_req: Request, res: Response) => {
      const fontsDir = path.resolve(__dirname, '../fonts');
      const files = fs.readdirSync(fontsDir).filter(f => f.endsWith('.ttf'));
      const fontNames = files.map(f => f.replace('.ttf', ''));
      res.json(fontNames);
    });



    //  GET /download?file=pink&watermark=John+Doe 
    this.app.get('/download', async (req: Request, res: Response) => {
      const file = (req.query.file as string)?.replace(/[^a-z_]/gi, '');
      const watermarkText = (req.query.watermark as string) || '';
      const fontName = (req.query.font as string) || 'Montserrat-VariableFont_wght';

      if (!file) {
        res.status(400).json({ error: 'Missing file parameter' });
        return;
      }

      const pdfPath = path.resolve(__dirname, '../pdfs', `${file}.pdf`);
      if (!fs.existsSync(pdfPath)) {
        res.status(404).json({ error: 'PDF not found' });
        return;
      }

      try {
        const pdfBytes = watermarkText.trim()
          ? await applyWatermarkToFirstPage(pdfPath, watermarkText, fontName)
          : fs.readFileSync(pdfPath);

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader(
          'Content-Disposition',
          `attachment; filename="${file}-watermarked.pdf"` //inline - to diaplay in browser, attachment - to force download
        );
        res.send(Buffer.from(pdfBytes));
      } catch (err) {
        console.error('Watermark error:', err);
        res.status(500).json({ error: 'Failed to process PDF' });
      }
    });









    //  POST /checkout 
    this.app.post('/checkout', async (request: Request, response: Response) => {
      const { products, total, watermark, fontName } = request.body;


      const uuidv4 = v4();
      const productsJsonString = JSON.stringify(products);
      const db = this.connection.promise();

      try {
        // 1. Wait for purchases insert
        await db.query(
          'INSERT INTO purchases (uuid, items, total_price) VALUES (?, ?, ?)',
          [uuidv4, productsJsonString, total]
        );

        // 2. Wait for ALL order inserts to complete
        const orderQuery =
          'INSERT INTO orders (uuid, id, name, type, layout, color, yearOfRelease, price, partNumber, img, productPage, quantity, pdfFileName) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';


        await Promise.all(
          products.map((product: PdfFormat) => {
            const formatted_YearofRelease = new Date(product.yearOfRelease).toISOString().split('T')[0];

            return db.query(orderQuery, [
              uuidv4, product.id, product.name, product.type, product.layout,
              product.color, formatted_YearofRelease, product.price,
              product['partNumber'], product.img, product['productPage'],
              product.quantity, product.pdfFileName,
            ]);
          })
        );


        // 3. Now it's safe to SELECT — all inserts are guaranteed done
        const [result] = await db.query<RowDataPacket[]>(
          'SELECT * FROM orders WHERE uuid = ?',
          [uuidv4]
        );



          const safeWatermark = encodeURIComponent(watermark || '');
          const safeFont = encodeURIComponent(fontName || '');
          const BASE_URL = process.env.BACKEND_URL;



          console.log('order result sample:', JSON.stringify((result as PdfFormat[])[0])); // debugging log

          const downloadUrls = (result as PdfFormat[]).flatMap((item) =>
            Array.from({ length: item.quantity }, () => ({
              name: item.name,
              image: `${BASE_URL}/${item.color}${item.layout === 'landscape' ? '_landscape' : ''}.png`,
              downloadLink: `${BASE_URL}/download?file=${item.pdfFileName}&watermark=${safeWatermark}&font=${safeFont}`,
            }))
          );

          response.json(downloadUrls);

      } catch (err) {
        console.error(err);
        response.status(500).json({ error: 'DB error' });
      }
});






    //  POST /homepage 
    this.app.post('/homepage', (_req: Request, res: Response) => {
      this.connection.query('SELECT * FROM products', (err, result) => {
        if (err) {
          console.error(err);
          res.status(500).json({ error: 'DB error' });
          return;
        }
        res.json(result);
      });
    });
  }

  start() {
    const PORT = process.env.PORT;
    this.app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
  }
}

const server = new Server();
server.start();
