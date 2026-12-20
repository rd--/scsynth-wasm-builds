_declareType_6("Type", true, "Type", ["@Object", "@Equal"], [], null);
_declareMethodList_3(["Type"], "Type", [[
  ["category"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLmNhdGVnb3J5RGljdGlvbmFyeS5jYXRlZ29yeU9mKCd0eXBlJywgc2VsZi5uYW1lKQoJfQ==",
  function (_self) {
    return _categoryOf_3(
      _categoryDictionary_1(_system),
      "type",
      _name_1(_self),
    );
  },
], [
  ["constructorName"],
  ["self"],
  "eyA6c2VsZiB8CgkJWyduZXcnLCBzZWxmLm5hbWUsICcvMCddLnN0cmluZ0NhdGVuYXRlCgl9",
  function (_self) {
    return _stringCatenate_1(["new", _name_1(_self), "/0"]);
  },
], [
  ["instanceOf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHZvaWQgPSBzeXN0ZW0udHlwZUxvb2t1cCgnVm9pZCcpOwoJCWxldCBtZXRob2QgPSB2b2lkLm1ldGhvZERpY3Rpb25hcnlbc2VsZi5jb25zdHJ1Y3Rvck5hbWVdOwoJCWxldCBjb25zdHJ1Y3Rvci8wID0gbWV0aG9kLmNvbXBpbGVkRnVuY3Rpb247CgkJbGV0IGluc3RhbmNlID0gY29uc3RydWN0b3IoKTsKCQlpbnN0YW5jZS5pbml0aWFsaXplITsKCQlpbnN0YW5jZQoJfQ==",
  function (_self) {
    let _void = _typeLookup_2(_system, "Void");
    let _method = _at_2(_methodDictionary_1(_void), _constructorName_1(_self));
    let _constructor_0 = _compiledFunction_1(_method);
    sl.splArityCheck(
      _constructor_0,
      0,
      "Initializer: _constructor_0",
    );
    let _instance = _constructor_0();
    _initializeInPlace_1(_instance);
    return _instance;
  },
], [
  ["isMeta"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5uYW1lLmVuZHNXaXRoKCdeJykKCX0=",
  function (_self) {
    return _endsWith_2(_name_1(_self), "^");
  },
], [
  ["methodDictionary"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFR5cGUpIC0+IE1hcCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHAxLm1ldGhvZERpY3Rpb25hcnk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.methodDictionary;
  },
], [
  ["methodList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tZXRob2REaWN0aW9uYXJ5LnZhbHVlcwoJfQ==",
  function (_self) {
    return _values_1(_methodDictionary_1(_self));
  },
], [
  ["name"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFR5cGUpIC0+IFN0cmluZyAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHAxLm5hbWU7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.name;
  },
], [
  ["packageName"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFR5cGUpIC0+IFN0cmluZyAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHAxLnBhY2thZ2VOYW1lOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.packageName;
  },
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJzwlPicuZm9ybWF0KFtzZWxmLm5hbWVdKQoJfQ==",
  function (_self) {
    return _format_2("<%>", [_name_1(_self)]);
  },
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWyduYW1lJywgJ3BhY2thZ2VOYW1lJywgJ3RyYWl0TmFtZUxpc3QnLCAnc2xvdE5hbWVMaXN0JywgJ21ldGhvZERpY3Rpb25hcnknXQoJfQ==",
  function (_self) {
    return [
      "name",
      "packageName",
      "traitNameList",
      "slotNameList",
      "methodDictionary",
    ];
  },
], [
  ["slotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFR5cGUpIC0+IFN0cmluZ1tdICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEuc2xvdE5hbWVBcnJheTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1.slotNameArray;
  },
], [
  ["traitList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmFpdE5hbWVMaXN0LmNvbGxlY3QgeyA6ZWFjaCB8CgkJCXN5c3RlbS50cmFpdExvb2t1cChlYWNoKQoJCX0KCX0=",
  function (_self) {
    return _collect_2(_traitNameList_1(_self), function (_each) {
      return _traitLookup_2(_system, _each);
    });
  },
], [
  ["traitNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFR5cGUpIC0+IFN0cmluZ1tdICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEudHJhaXROYW1lQXJyYXk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.traitNameArray;
  },
]]);
