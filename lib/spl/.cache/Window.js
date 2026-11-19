sl.addType(
  true,
  "Window",
  "Window",
  ["@Object"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Window",
);

sl.addMethodToExistingType(
  "Window",
  "Window",
  "alert",
  ["self", "aString"],
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return _self.alert(_aString);
  }, ["self", "aString"]),
  "{ :self :aString |\n\t\t<primitive:\n\t\treturn _self.alert(_aString);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Window",
  "Window",
  "caches",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.caches;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.caches;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Window",
  "Window",
  "confirm",
  ["self", "aString"],
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return _self.confirm(_aString);
  }, ["self", "aString"]),
  "{ :self :aString |\n\t\t<primitive:\n\t\treturn _self.confirm(_aString);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Window",
  "Window",
  "document",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.document;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.document;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Window",
  "Window",
  "localStorage",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.localStorage;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.localStorage;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Window",
  "Window",
  "location",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.location;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.location;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Window",
  "Window",
  "name",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.name;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.name;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Window",
  "Window",
  "navigator",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.navigator;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.navigator;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Window",
  "Window",
  "prompt",
  ["self", "message", "defaultValueString"],
  sl.annotateFunction(function (_self, _message, _defaultValueString) {
    /* Primitive */
    return _self.prompt(_message, _defaultValueString);
  }, ["self", "message", "defaultValueString"]),
  "{ :self :message :defaultValueString |\n\t\t<primitive:\n\t\treturn _self.prompt(_message, _defaultValueString);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Window",
  "Window",
  "pseudoSlotNameList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return ["localStorage", "location", "name", "navigator", "sessionStorage"];
  }, ["self"]),
  "{ :self |\n\t\t['localStorage', 'location', 'name', 'navigator', 'sessionStorage']\n\t}",
);

sl.addMethodToExistingType(
  "Window",
  "Window",
  "requestAnimationFrame",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Primitive */
    return _self.requestAnimationFrame(_aBlock_1);
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\t<primitive:\n\t\treturn _self.requestAnimationFrame(_aBlock_1);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Window",
  "Window",
  "sessionStorage",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.sessionStorage;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.sessionStorage;\n\t\t>\n\t}",
);
