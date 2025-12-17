import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import {sendEmail} from './src/email_service.js'

dotenv.config();

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
const port = process.env.PORT || 3000;

// __dirname replacement for ES Module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// static files
app.use(express.static(path.join(__dirname, 'public')));







//get LOGIN
app.get('/login', (req, res) => {
    res.render('login', {
        redirect: req.query.redirect,
        code: req.query.code
    });
});

//post LOGIN
app.post('/login', (req, res) => {
    const {username,password,redirect,code} = req.body
    console.log(redirect)
    res.send('Login success (dummy)');
});


//post LOGOUT

//get USER
//get HOME
app.get('/', (req, res) => {
    res.render('home');
});


//post send email
app.post('/reset-password', async (req, res) => {
    console.log(req.body)
  const { email } = req.body;

  // token dummy (nanti bisa JWT / random string)
  const token = 'abc123reset';
  const resetLink = `http://localhost:9000/reset-password/${token}`;

  const success = await sendEmail({
    to: email,
    subject: 'Reset Password',
    html: `
      <h3>Reset Password</h3>
      <p>Klik link berikut untuk reset password:</p>
      <a href="${resetLink}">${resetLink}</a>
      <p>Link berlaku 15 menit.</p>
    `
  });

  if (!success) {
    return res.status(500).json({ message: 'Gagal mengirim email' });
  }
  res.json({ message: 'Reset password sudah dikirim melalui email' });
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})