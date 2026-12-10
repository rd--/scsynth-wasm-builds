_declareType_6("Trait", true, "Trait", ["@Object", "@Equal"], [], null);
_declareMethodList_3(["Trait"], "Trait", [[
  ["addMethodsTo"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXRyYWl0Lm1ldGhvZERpY3Rpb25hcnkudmFsdWVzLmRvIHsgOm1ldGhvZCB8CgkJCWFDb2xsZWN0aW9uLmFkZCEobWV0aG9kKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    return _do_2(
      _values_1(_methodDictionary_1(_trait)),
      sl.annotateFunction(function (_method) {
        /* Statements */
        return _addInPlace_2(_aCollection, _method);
      }, ["method"]),
    );
  }, ["self", "aCollection"]),
], [
  ["methodDictionary"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubWV0aG9kRGljdGlvbmFyeTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.methodDictionary;
  }, ["self"]),
], [
  ["methodList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tZXRob2REaWN0aW9uYXJ5LnZhbHVlcwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _values_1(_methodDictionary_1(_self));
  }, ["self"]),
], [
  ["name"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubmFtZTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.name;
  }, ["self"]),
], [
  ["packageName"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucGFja2FnZU5hbWU7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.packageName;
  }, ["self"]),
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5uYW1lCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _name_1(_self);
  }, ["self"]),
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydtZXRob2REaWN0aW9uYXJ5JywgJ25hbWUnLCAncGFja2FnZU5hbWUnXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return ["methodDictionary", "name", "packageName"];
  }, ["self"]),
], [
  ["unqualifiedName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5uYW1lLmFsbEJ1dEZpcnN0Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allButFirst_1(_name_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "Trait", [[
  ["isTraitName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZlsxXSA9ICdAJwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_at_2(_self, 1n), "@");
  }, ["self"]),
]]);
