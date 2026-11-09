sl.addTrait("@Unordered", "Unordered");

sl.addMethodToExistingTrait(
  "@Unordered",
  "Unordered",
  "at",
  ["self", "index"],
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _errorNotIndexed_1(_self);
  }, ["self", "index"]),
  "{ :self :index |\n\t\tself.errorNotIndexed\n\t}",
);

sl.addMethodToExistingTrait(
  "@Unordered",
  "Unordered",
  "putInPlace",
  ["self", "index", "value"],
  sl.annotateFunction(function (_self, _index, _value) {
    /* Statements */
    return _errorNotIndexed_1(_self);
  }, ["self", "index", "value"]),
  "{ :self :index :value |\n\t\tself.errorNotIndexed\n\t}",
);
