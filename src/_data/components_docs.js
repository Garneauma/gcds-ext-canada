const docs = require('../../dist/docs.json').components;
const metadata = require('./components')();

const metadataByTag = Object.fromEntries(
  metadata.map((component) => [component.tag, component])
);

module.exports = docs.reduce((result, doc) => {
  result[doc.tag] = {
    docs: doc,
    meta: metadataByTag[doc.tag],
  };
  return result;
}, {});