_declareType_6(
  "Storage",
  true,
  "Storage",
  ["@Object", "@Collection", "@Dictionary"],
  [],
  null,
);
_declareMethodList_3(["Storage"], "Storage", [[
  ["at"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQlrZXkuYXNzZXJ0SXNTdHJpbmc7CgkJc2VsZi5hc3NlcnRJc1ZhbGlkS2V5KGtleSk7CgkJc2VsZi51bmNoZWNrZWRBdChrZXkpCgl9",
  function (_self, _key) {
    _assertIsString_1(_key);
    _assertIsValidKey_2(_self, _key);
    return _uncheckedAt_2(_self, _key);
  },
], [
  ["includesKey"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQlzZWxmLmtleXMuaW5jbHVkZXMoa2V5KQoJfQ==",
  function (_self, _key) {
    return _includes_2(_keys_1(_self), _key);
  },
], [
  ["indices", "keys"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0b3JhZ2UpIC0+IFN0cmluZ1tdICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCByID0gW107CgkJZm9yKGxldCBpbmRleCA9IDA7IGluZGV4IDwgcDEubGVuZ3RoOyBpbmRleCsrKSB7CgkJCXIucHVzaChwMS5rZXkoaW5kZXgpKTsKCQl9OwoJCXJldHVybiByOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    const r = [];
    for (let index = 0; index < p1.length; index++) {
      r.push(p1.key(index));
    }
    return r;
  },
], [
  ["isEqual", "equalsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWlzSWRlbnRpY2FsKHNlbGYsIGFuT2JqZWN0KQoJfQ==",
  function (_self, _anObject) {
    return _isIdentical_2(_self, _anObject);
  },
], [
  ["putInPlace"],
  ["self", "key", "value"],
  "eyA6c2VsZiA6a2V5IDp2YWx1ZSB8CgkJa2V5LmFzc2VydElzU3RyaW5nOwoJCXZhbHVlLmFzc2VydElzU3RyaW5nOwoJCXNlbGYudW5jaGVja2VkUHV0IShrZXksIHZhbHVlKQoJfQ==",
  function (_self, _key, _value) {
    _assertIsString_1(_key);
    _assertIsString_1(_value);
    return _uncheckedPutInPlace_3(_self, _key, _value);
  },
], [
  ["removeAllInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0b3JhZ2UpIC0+IE5pbCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcDEuY2xlYXIoKTsKCQk+CgkJbmlsCgl9",
  function (_self) {
    const p1 = _self;
    p1.clear();
    return null;
  },
], [
  ["removeKeyInPlace"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQlzZWxmLnJlbW92ZUtleUlmQWJzZW50IShrZXkpIHsKCQkJc2VsZi5lcnJvcigncmVtb3ZlS2V5ITogaW52YWxpZCBrZXknKQoJCX0KCX0=",
  function (_self, _key) {
    return _removeKeyIfAbsentInPlace_3(_self, _key, function () {
      return _error_2(_self, "removeKey!: invalid key");
    });
  },
], [
  ["removeKeyIfAbsentInPlace"],
  ["self", "key", "aFunction/0"],
  "eyA6c2VsZiA6a2V5IDphRnVuY3Rpb24vMCB8CgkJc2VsZi5pbmNsdWRlc0tleShrZXkpLmlmIHsKCQkJc2VsZi51bmNoZWNrZWRSZW1vdmVLZXkhKGtleSkKCQl9IHsKCQkJYUZ1bmN0aW9uKCkKCQl9Cgl9",
  function (_self, _key, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _key, _aFunction_0",
    );

    return _if_3(_includesKey_2(_self, _key), function () {
      return _uncheckedRemoveKeyInPlace_2(_self, _key);
    }, function () {
      return _aFunction_0();
    });
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0b3JhZ2UpIC0+IEludGVnZXIgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBCaWdJbnQocDEubGVuZ3RoKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return BigInt(p1.length);
  },
], [
  ["uncheckedAt"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQk8cHJpbWl0aXZlOgkvKiAoU3RvcmFnZSwgU3RyaW5nKSAtPiBTdHJpbmcgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2tleTsKCQlyZXR1cm4gcDEuZ2V0SXRlbShwMik7CgkJPgoJfQ==",
  function (_self, _key) {
    const p1 = _self;
    const p2 = _key;
    return p1.getItem(p2);
  },
], [
  ["uncheckedPutInPlace"],
  ["self", "key", "value"],
  "eyA6c2VsZiA6a2V5IDp2YWx1ZSB8CgkJPHByaW1pdGl2ZToJLyogKFN0b3JhZ2UsIFN0cmluZywgU3RyaW5nKSAtPiBTdHJpbmcgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2tleTsKCQljb25zdCBwMyA9IF92YWx1ZTsKCQlwMS5zZXRJdGVtKHAyLCBwMyk7CgkJPgoJCXZhbHVlCgl9",
  function (_self, _key, _value) {
    const p1 = _self;
    const p2 = _key;
    const p3 = _value;
    p1.setItem(p2, p3);
    return _value;
  },
], [
  ["uncheckedRemoveKeyInPlace"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQk8cHJpbWl0aXZlOgkvKiAoU3RvcmFnZSwgU3RyaW5nKSAtPiBTdHJpbmcgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2tleTsKCQljb25zdCByID0gcDEuZ2V0SXRlbShwMik7CgkJcDEucmVtb3ZlSXRlbShwMik7CgkJcmV0dXJuIHI7CgkJPgoJfQ==",
  function (_self, _key) {
    const p1 = _self;
    const p2 = _key;
    const r = p1.getItem(p2);
    p1.removeItem(p2);
    return r;
  },
]]);
