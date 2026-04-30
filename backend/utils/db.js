const fs   = require('fs')
const path = require('path')

const dataDir = path.join(__dirname, '../data')

const read  = (file) => JSON.parse(fs.readFileSync(path.join(dataDir, file), 'utf8'))
const write = (file, data) => fs.writeFileSync(path.join(dataDir, file), JSON.stringify(data, null, 2))

module.exports = { read, write }
