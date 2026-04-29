const express = require('express');
const app = express();
app.get('/', (req, res) => res.json({message:'react-native-web running',version:'1.0.0'}));
app.listen(3000, () => console.log('react-native-web listening'));
module.exports = app;
