const fs = require('fs').promises

module.exports = async (data) => {
    try {
        await fs.appendFile('info.log', data + '\n');
        console.log('Info successfully written to info.log');
    } catch (err) {
        console.error('Error writing info to file:', err);
    }
}