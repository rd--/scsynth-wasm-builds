_declareType_6("Headers", true, "Headers", ["@Object"], [], null);
_declareMethodList_3(["Headers"], "Headers", [[
  ["Record", "headersToRecord"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEhlYWRlcnMpIC0+IFJlY29yZCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgciA9IHt9OwoJCXAxLmZvckVhY2goCgkJCWZ1bmN0aW9uKHZhbHVlLCBrZXkpIHsKCQkJCXJba2V5XSA9IHZhbHVlOwoJCQl9CgkJKTsKCQlyZXR1cm4gcjsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    const r = {};
    p1.forEach(
      function (value, key) {
        r[key] = value;
      },
    );
    return r;
  },
], [
  ["at"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSBTdHJpbmcgfAoJCXNlbGYudW5jaGVja2VkQXQobmFtZSkKCX0=",
  function (_self, _name) {
    _name = _String_1(_name);
    return _uncheckedAt_2(_self, _name);
  },
], [
  ["atIfAbsent"],
  ["self", "name", "aFunction/0"],
  "eyA6c2VsZiA6bmFtZSBTdHJpbmcgOmFGdW5jdGlvbi8wIHwKCQlzZWxmLmluY2x1ZGVzS2V5KG5hbWUpLmlmIHsKCQkJc2VsZltuYW1lXQoJCX0gewoJCQlhRnVuY3Rpb24oKQoJCX0KCX0=",
  function (_self, _name, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _name, _aFunction_0",
    );

    _name = _String_1(_name);
    return _if_3(_includesKey_2(_self, _name), function () {
      return _at_2(_self, _name);
    }, function () {
      return _aFunction_0();
    });
  },
], [
  ["contentType"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdElmQWJzZW50KCdDb250ZW50LVR5cGUnKSB7CgkJCScnCgkJfQoJfQ==",
  function (_self) {
    return _atIfAbsent_3(_self, "Content-Type", function () {
      return "";
    });
  },
], [
  ["includesKey"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSBTdHJpbmcgfAoJCXNlbGYudW5jaGVja2VkSW5jbHVkZXNLZXkobmFtZSkKCX0=",
  function (_self, _name) {
    _name = _String_1(_name);
    return _uncheckedIncludesKey_2(_self, _name);
  },
], [
  ["putInPlace"],
  ["self", "name", "value"],
  "eyA6c2VsZiA6bmFtZSBTdHJpbmcgOnZhbHVlIFN0cmluZyB8CgkJc2VsZi51bmNoZWNrZWRQdXQhKG5hbWUsIHZhbHVlKQoJfQ==",
  function (_self, _name, _value) {
    _name = _String_1(_name);
    _value = _String_1(_value);
    return _uncheckedPutInPlace_3(_self, _name, _value);
  },
], [
  ["removeKeyInPlace"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSBTdHJpbmcgfAoJCXNlbGYudW5jaGVja2VkUmVtb3ZlS2V5IShuYW1lKQoJfQ==",
  function (_self, _name) {
    _name = _String_1(_name);
    return _uncheckedRemoveKeyInPlace_2(_self, _name);
  },
], [
  ["uncheckedAt"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJPHByaW1pdGl2ZToJLyogKEhlYWRlcnMsIFN0cmluZykgLT4gU3RyaW5nfE5pbCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfbmFtZTsKCQlyZXR1cm4gcDEuZ2V0KHAyKTsKCQk+Cgl9",
  function (_self, _name) {
    const p1 = _self;
    const p2 = _name;
    return p1.get(p2);
  },
], [
  ["uncheckedIncludesKey"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJPHByaW1pdGl2ZToJLyogKEhlYWRlcnMsIFN0cmluZykgLT4gQm9vbGVhbiAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfbmFtZTsKCQlyZXR1cm4gcDEuaGFzKHAyKTsKCQk+Cgl9",
  function (_self, _name) {
    const p1 = _self;
    const p2 = _name;
    return p1.has(p2);
  },
], [
  ["uncheckedPutInPlace"],
  ["self", "name", "value"],
  "eyA6c2VsZiA6bmFtZSA6dmFsdWUgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9uYW1lOwoJCWNvbnN0IHAzID0gX3ZhbHVlOwoJCXAxLnNldChwMiwgcDMpOwoJCT4KCQl2YWx1ZQoJfQ==",
  function (_self, _name, _value) {
    const p1 = _self;
    const p2 = _name;
    const p3 = _value;
    p1.set(p2, p3);
    return _value;
  },
], [
  ["uncheckedRemoveKeyInPlace"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX25hbWU7CgkJcmV0dXJuIHAxLmRlbGV0ZShwMik7CgkJPgoJfQ==",
  function (_self, _name) {
    const p1 = _self;
    const p2 = _name;
    return p1.delete(p2);
  },
]]);
_declareMethodList_3(["Record"], "Headers", [[
  ["Headers"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFJlY29yZCkgLT4gSGVhZGVycyAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIG5ldyBIZWFkZXJzKHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return new Headers(p1);
  },
]]);
