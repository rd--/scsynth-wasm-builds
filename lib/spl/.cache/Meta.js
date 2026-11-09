sl.extendTypeOrTraitWithMethod(
  "String",
  "Meta",
  "Meta",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return {
      "_type": _self + "^",
      "_isMeta": true,
      "subject": _self,
    };
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn {\n\t\t\t'_type': _self + '^',\n\t\t\t'_isMeta': true,\n\t\t\t'subject': _self\n\t\t}\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "Meta",
  "meta",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Meta_1(_typeName_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.typeName.Meta\n\t}",
);
