_declareType_6("Trait", true, "Trait", ["@Object", "@Equal"], [], null);
_declareMethodList_3(["Trait"], "Trait", [[
  ["addMethodsTo"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXRyYWl0Lm1ldGhvZERpY3Rpb25hcnkudmFsdWVzLmRvIHsgOm1ldGhvZCB8CgkJCWFDb2xsZWN0aW9uLmFkZCEobWV0aG9kKQoJCX0KCX0=",
  function (_self, _aCollection) {
    return _do_2(_values_1(_methodDictionary_1(_trait)), function (_method) {
      return _addInPlace_2(_aCollection, _method);
    });
  },
], [
  ["methodDictionary"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFRyYWl0KSAtPiBNYXAgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS5tZXRob2REaWN0aW9uYXJ5OwoJCT4KCX0=",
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
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFRyYWl0KSAtPiBTdHJpbmcgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS5uYW1lOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.name;
  },
], [
  ["packageName"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFRyYWl0KSAtPiBTdHJpbmcgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS5wYWNrYWdlTmFtZTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1.packageName;
  },
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5uYW1lCgl9",
  function (_self) {
    return _name_1(_self);
  },
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydtZXRob2REaWN0aW9uYXJ5JywgJ25hbWUnLCAncGFja2FnZU5hbWUnXQoJfQ==",
  function (_self) {
    return ["methodDictionary", "name", "packageName"];
  },
], [
  ["unqualifiedName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5uYW1lLmFsbEJ1dEZpcnN0Cgl9",
  function (_self) {
    return _allButFirst_1(_name_1(_self));
  },
]]);
_declareMethodList_3(["String"], "Trait", [[
  ["isTraitName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZlsxXSA9ICdAJwoJfQ==",
  function (_self) {
    return _equalsSign_2(_at_2(_self, 1n), "@");
  },
]]);
