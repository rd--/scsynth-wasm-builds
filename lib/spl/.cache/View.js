sl.addTrait("@View", "View");

sl.addMethodToExistingTrait(
  "@View",
  "View",
  "frameMenuItems",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [];
  }, ["self"]),
  "{ :self |\n\t\t[]\n\t}",
);

sl.addMethodToExistingTrait(
  "@View",
  "View",
  "frameMutateInPlace",
  ["self", "aFrame"],
  sl.annotateFunction(function (_self, _aFrame) {
  }, ["self", "aFrame"]),
  "{ :self :aFrame |\n\t}",
);

sl.addMethodToExistingTrait(
  "@View",
  "View",
  "name",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _replaceStringAll_3(_title_1(_self), " ", "");
  }, ["self"]),
  "{ :self |\n\t\tself.title.replaceStringAll(' ', '')\n\t}",
);

sl.addMethodToExistingTrait(
  "@View",
  "View",
  "outerElement",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "@View>>outerElement");
  }, ["self"]),
  "{ :self |\n\t\tself.typeResponsibility('@View>>outerElement')\n\t}",
);

sl.addMethodToExistingTrait(
  "@View",
  "View",
  "title",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeName_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.typeName\n\t}",
);
