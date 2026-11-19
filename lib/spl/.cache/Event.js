sl.addTrait("@Event", "Event");

sl.addMethodToExistingTrait(
  "@Event",
  "Event",
  "cancelable",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.cancelable;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.cancelable;\n\t\t>\n\t}",
);

sl.addMethodToExistingTrait(
  "@Event",
  "Event",
  "preventDefault",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.preventDefault();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.preventDefault();\n\t\t>\n\t}",
);

sl.addMethodToExistingTrait(
  "@Event",
  "Event",
  "stopImmediatePropagation",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.stopImmediatePropagation();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.stopImmediatePropagation();\n\t\t>\n\t}",
);

sl.addMethodToExistingTrait(
  "@Event",
  "Event",
  "stopPropagation",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.stopPropagation();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.stopPropagation();\n\t\t>\n\t}",
);

sl.addMethodToExistingTrait(
  "@Event",
  "Event",
  "stopPropagationAndPreventDefault",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    _stopPropagation_1(_self);
    return _ifTrue_2(
      _cancelable_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _preventDefault_1(_self);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.stopPropagation;\n\t\tself.cancelable.ifTrue {\n\t\t\tself.preventDefault\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@Event",
  "Event",
  "target",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.target;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.target;\n\t\t>\n\t}",
);

sl.addMethodToExistingTrait(
  "@Event",
  "Event",
  "timeStamp",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.timeStamp;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.timeStamp;\n\t\t>\n\t}",
);

sl.addMethodToExistingTrait(
  "@Event",
  "Event",
  "type",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.type;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.type;\n\t\t>\n\t}",
);

sl.addType(
  true,
  "Event",
  "Event",
  ["@Object", "@Event"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Event",
);

sl.copyTraitMethodsToType(
  "@Event",
  "Event",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Event",
  "Event",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Event(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn new Event(_self);\n\t\t>\n\t}",
);
