sl.addTrait("@EventTarget", "EventTarget");

sl.addMethodToExistingTrait(
  "@EventTarget",
  "EventTarget",
  "addEventListener",
  ["self", "aString", "aBlock/1"],
  sl.annotateFunction(function (_self, _aString, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aString, _aBlock_1",
    ); /* Primitive */
    return _self.addEventListener(_aString, _aBlock_1);
  }, ["self", "aString", "aBlock/1"]),
  "{ :self :aString :aBlock/1 |\n\t\t<primitive:\n\t\treturn _self.addEventListener(_aString, _aBlock_1);\n\t\t>\n\t}",
);

sl.addMethodToExistingTrait(
  "@EventTarget",
  "EventTarget",
  "addEventListener",
  ["self", "aString", "aBlock/1", "options"],
  sl.annotateFunction(function (_self, _aString, _aBlock_1, _options) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aString, _aBlock_1, _options",
    ); /* Primitive */
    return _self.addEventListener(_aString, _aBlock_1, _options);
  }, ["self", "aString", "aBlock/1", "options"]),
  "{ :self :aString :aBlock/1 :options |\n\t\t<primitive:\n\t\treturn _self.addEventListener(_aString, _aBlock_1, _options);\n\t\t>\n\t}",
);

sl.addMethodToExistingTrait(
  "@EventTarget",
  "EventTarget",
  "dispatchEvent",
  ["self", "event"],
  sl.annotateFunction(function (_self, _event) {
    /* Primitive */
    return _self.dispatchEvent(_event);
  }, ["self", "event"]),
  "{ :self :event |\n\t\t<primitive:\n\t\treturn _self.dispatchEvent(_event);\n\t\t>\n\t}",
);

sl.addMethodToExistingTrait(
  "@EventTarget",
  "EventTarget",
  "removeEventListener",
  ["self", "aString", "aBlock/1"],
  sl.annotateFunction(function (_self, _aString, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aString, _aBlock_1",
    ); /* Primitive */
    return _self.removeEventListener(_aString, _aBlock_1);
  }, ["self", "aString", "aBlock/1"]),
  "{ :self :aString :aBlock/1 |\n\t\t<primitive:\n\t\treturn _self.removeEventListener(_aString, _aBlock_1);\n\t\t>\n\t}",
);
