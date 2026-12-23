// domutils < 4.1.0 is vulnerable, but domutils 4 removed the node type helpers
// that cheerio-select 2 and css-select 4/5 still call (e.g. DomUtils.isTag).
// Remove this package once those dependents support domutils 4.
export * from 'domutils-v4';
export { isTag, isCDATA, isText, isComment, isDocument, hasChildren } from 'domhandler';
