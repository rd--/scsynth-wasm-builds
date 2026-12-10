_declareType_6("Type", true, "Type", ["@Object", "@Equal"], [], null);
_declareMethodList_3(["Type"], "Type", [[
  ["category"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLmNhdGVnb3J5RGljdGlvbmFyeS5jYXRlZ29yeU9mKCd0eXBlJywgc2VsZi5uYW1lKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _categoryOf_3(
      _categoryDictionary_1(_system),
      "type",
      _name_1(_self),
    );
  }, ["self"]),
], [
  ["constructorName"],
  ["self"],
  "eyA6c2VsZiB8CgkJWyduZXcnLCBzZWxmLm5hbWUsICcvMCddLnN0cmluZ0NhdGVuYXRlCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stringCatenate_1(["new", _name_1(_self), "/0"]);
  }, ["self"]),
], [
  ["instanceOf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHZvaWQgPSBzeXN0ZW0udHlwZUxvb2t1cCgnVm9pZCcpOwoJCWxldCBtZXRob2QgPSB2b2lkLm1ldGhvZERpY3Rpb25hcnlbc2VsZi5jb25zdHJ1Y3Rvck5hbWVdOwoJCWxldCBjb25zdHJ1Y3Rvci8wID0gbWV0aG9kLmNvbXBpbGVkRnVuY3Rpb247CgkJbGV0IGluc3RhbmNlID0gY29uc3RydWN0b3IoKTsKCQlpbnN0YW5jZS5pbml0aWFsaXplITsKCQlpbnN0YW5jZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _void = _typeLookup_2(_system, "Void");
    let _method = _at_2(_methodDictionary_1(_void), _constructorName_1(_self));
    let _constructor_0 = _compiledFunction_1(_method);
    sl.splArityCheck(_constructor_0, 0, "Initializer: _constructor_0");
    let _instance = _constructor_0();
    _initializeInPlace_1(_instance);
    return _instance;
  }, ["self"]),
], [
  ["isMeta"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5uYW1lLmVuZHNXaXRoKCdeJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _endsWith_2(_name_1(_self), "^");
  }, ["self"]),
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
  "eyA6c2VsZiB8CgkJJzwlPicuZm9ybWF0KFtzZWxmLm5hbWVdKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("<%>", [_name_1(_self)]);
  }, ["self"]),
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWyduYW1lJywgJ3BhY2thZ2VOYW1lJywgJ3RyYWl0TmFtZUxpc3QnLCAnc2xvdE5hbWVMaXN0JywgJ21ldGhvZERpY3Rpb25hcnknXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [
      "name",
      "packageName",
      "traitNameList",
      "slotNameList",
      "methodDictionary",
    ];
  }, ["self"]),
], [
  ["slotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc2xvdE5hbWVBcnJheTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.slotNameArray;
  }, ["self"]),
], [
  ["traitList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmFpdE5hbWVMaXN0LmNvbGxlY3QgeyA6ZWFjaCB8CgkJCXN5c3RlbS50cmFpdExvb2t1cChlYWNoKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(
      _traitNameList_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _traitLookup_2(_system, _each);
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["traitNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudHJhaXROYW1lQXJyYXk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.traitNameArray;
  }, ["self"]),
]]);
