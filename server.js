// بيتنا — صفحة بسيطة بتجمع اللينكات
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
  console.log('بيتنا شغّالة على http://localhost:' + PORT);
});
