sl.addTrait("@Json", "Json");

sl.addMethodToExistingTrait(
  "@Json",
  "Json",
  "encodeJson",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "encodeJson");
  }, ["self"]),
  "{ :self |\n\t\tself.typeResponsibility('encodeJson')\n\t}",
);

sl.addMethodToExistingTrait(
  "@Json",
  "Json",
  "isJson",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return true;
  }, ["self"]),
  "{ :self |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingTrait(
  "@Json",
  "Json",
  "uncheckedEncodeJson",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return JSON.stringify(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return JSON.stringify(_self);>\n\t}",
);

sl.addMethodToExistingTrait(
  "@Json",
  "Json",
  "uncheckedEncodeJson",
  ["self", "replacer", "space"],
  sl.annotateFunction(function (_self, _replacer, _space) {
    /* Primitive */
    return JSON.stringify(_self, _replacer, _space);
  }, ["self", "replacer", "space"]),
  "{ :self :replacer :space |\n\t\t<primitive: return JSON.stringify(_self, _replacer, _space);>\n\t}",
);
