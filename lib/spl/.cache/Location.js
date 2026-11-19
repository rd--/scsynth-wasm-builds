/*  Requires: Url  */

sl.addType(
  true,
  "Location",
  "Location",
  ["@Object", "@Url"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Location",
);

sl.copyTraitMethodsToType(
  "@Url",
  "Location",
);

sl.addMethodToExistingType(
  "Location",
  "Location",
  "pseudoSlotNameList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return ["protocol", "hostName", "port", "pathName", "search", "hash"];
  }, ["self"]),
  "{ :self |\n\t\t['protocol', 'hostName', 'port', 'pathName', 'search', 'hash']\n\t}",
);

sl.addMethodToExistingType(
  "Location",
  "Location",
  "reload",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.reload();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.reload();\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Location",
  "Location",
  "replace",
  ["self", "url"],
  sl.annotateFunction(function (_self, _url) {
    /* Primitive */
    return _self.reload(_url);
  }, ["self", "url"]),
  "{ :self :url |\n\t\t<primitive:\n\t\treturn _self.reload(_url);\n\t\t>\n\t}",
);
