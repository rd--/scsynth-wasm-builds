_declareType_6(
  "Float64Array",
  true,
  "Float64Array",
  [
    "@Object",
    "@New",
    "@Copy",
    "@Store",
    "@Equal",
    "@Compare",
    "@Do",
    "@At",
    "@Indices",
    "@Put",
    "@Collection",
    "@Sequence",
  ],
  [],
  null,
);
_declareMethodList_3(["Float64Array"], "Float64Array", [[
  ["atIfAbsent"],
  ["self", "index", "ifAbsent/0"],
  "eyA6c2VsZiA6aW5kZXggOmlmQWJzZW50LzAgfAoJCTxwcmltaXRpdmU6CS8qIChGbG9hdDY0QXJyYXksIEludGVnZXIsIEZ1bmN0aW9uKSAtPiBGbG9hdCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfaW5kZXg7CgkJY29uc3QgemVyb0luZGV4ID0gc2wuYXJyYXlDaGVja0luZGV4KHAxLCBwMik7CgkJaWYoemVyb0luZGV4ICE9IC0xLjApIHsKCQkJcmV0dXJuIHAxW3plcm9JbmRleF07CgkJfQoJCT4KCQlpZkFic2VudCgpCgl9",
  function (_self, _index, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _index, _ifAbsent_0",
    );
    const p1 = _self;
    const p2 = _index;
    const zeroIndex = sl.arrayCheckIndex(p1, p2);
    if (zeroIndex != -1.0) {
      return p1[zeroIndex];
    }
    return _ifAbsent_0();
  },
], [
  ["collect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9hRnVuY3Rpb25fMTsKCQljb25zdCBmID0gZnVuY3Rpb24oZWxlbWVudCwgX3VudXNlZEluZGV4LCBfdW51c2VkQXJyYXkpIHsKCQkJcmV0dXJuIHAyKGVsZW1lbnQpCgkJfTsKCQlyZXR1cm4gcDEubWFwKGYpOwoJCT4KCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );
    const p1 = _self;
    const p2 = _aFunction_1;
    const f = function (element, _unusedIndex, _unusedArray) {
      return p2(element);
    };
    return p1.map(f);
  },
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9hRnVuY3Rpb25fMTsKCQljb25zdCBmID0gZnVuY3Rpb24oZWxlbWVudCwgX3VudXNlZEluZGV4LCBfdW51c2VkQXJyYXkpIHsKCQkJcmV0dXJuIHAyKGVsZW1lbnQpCgkJfTsKCQlwMS5mb3JFYWNoKGYpOwoJCT4KCQluaWwKCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );
    const p1 = _self;
    const p2 = _aFunction_1;
    const f = function (element, _unusedIndex, _unusedArray) {
      return p2(element);
    };
    p1.forEach(f);
    return null;
  },
], [
  ["encode"],
  ["self", "littleEndian"],
  "eyA6c2VsZiA6bGl0dGxlRW5kaWFuIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfbGl0dGxlRW5kaWFuOwoJCXJldHVybiBzYy5lbmNvZGVGbG9hdDY0QXJyYXkocDEsIHAyKTsKCQk+Cgl9",
  function (_self, _littleEndian) {
    const p1 = _self;
    const p2 = _littleEndian;
    return sc.encodeFloat64Array(p1, p2);
  },
], [
  ["putInPlace"],
  ["self", "index", "anObject"],
  "eyA6c2VsZiA6aW5kZXggOmFuT2JqZWN0IHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfaW5kZXg7CgkJY29uc3QgcDMgPSBfYW5PYmplY3Q7CgkJaWYgKHNsLmlzSnNGbG9hdChwMykpIHsKCQkJY29uc3QgemVyb0luZGV4ID0gc2wuYXJyYXlDaGVja0luZGV4KHAxLCBwMik7CgkJCWlmKHplcm9JbmRleCAhPSAtMS4wKSB7CgkJCQlwMVt6ZXJvSW5kZXhdID0gcDM7CgkJCQlyZXR1cm4gcDM7CgkJCX0KCQl9CgkJPgoJCXNlbGYuZXJyb3JJbnZhbGlkSW5kZXgoJ3B1dCE6IGludmFsaWQgaW5kZXggb3IgdmFsdWUgbm90IGEgZmxvYXQnLCBbaW5kZXgsIGFuT2JqZWN0XSkKCX0=",
  function (_self, _index, _anObject) {
    const p1 = _self;
    const p2 = _index;
    const p3 = _anObject;
    if (sl.isJsFloat(p3)) {
      const zeroIndex = sl.arrayCheckIndex(p1, p2);
      if (zeroIndex != -1.0) {
        p1[zeroIndex] = p3;
        return p3;
      }
    }
    return _errorInvalidIndex_3(
      _self,
      "put!: invalid index or value not a float",
      [_index, _anObject],
    );
  },
], [
  ["shallowCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBuZXcgRmxvYXQ2NEFycmF5KHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return new Float64Array(p1);
  },
], [
  ["species"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl6ZXJvRmxvYXQ2NEFycmF5LzEKCX0=",
  function (_unused) {
    return _zeroFloat64Array_1;
  },
], [
  ["storageType"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQknRmxvYXQ2NCcKCX0=",
  function (_unused) {
    return "Float64";
  },
]]);
_declareMethodList_3(["Integer"], "Float64Array", [[
  ["Float64Array", "constantFloat64Array"],
  ["n", "x"],
  "eyA6biA6eCB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IE51bWJlcihfbik7CgkJY29uc3QgcDIgPSBOdW1iZXIoX3gpOwoJCXJldHVybiBuZXcgRmxvYXQ2NEFycmF5KHAxKS5maWxsKHAyKTsKCQk+Cgl9",
  function (_n, _x) {
    const p1 = Number(_n);
    const p2 = Number(_x);
    return new Float64Array(p1).fill(p2);
  },
], [
  ["zeroFloat64Array"],
  ["n"],
  "eyA6biB8CgkJRmxvYXQ2NEFycmF5KG4sIDAuMCkKCX0=",
  function (_n) {
    return _Float64Array_2(_n, 0.0);
  },
]]);
_declareMethodList_3(["List"], "Float64Array", [[
  ["Float64Array", "listToFloat64Array"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6YUxpc3QgfAoJCQlsZXQgZmxvYXRMaXN0ID0gRmxvYXQoYUxpc3QpOwoJCQlmbG9hdExpc3QuaXNGbG9hdFZlY3Rvci5pZkZhbHNlIHsKCQkJCXNlbGYuZXJyb3IoJ0Zsb2F0NjRBcnJheTogaW52YWxpZCBpbnB1dCcpCgkJCX07CgkJCWZsb2F0TGlzdC51bmNoZWNrZWRGbG9hdDY0QXJyYXkKCQl9Cgl9",
  function (_self) {
    return _atVectorOrElementwise_2(_self, function (_aList) {
      let _floatList = _Float_1(_aList);
      _ifFalse_2(_isFloatVector_1(_floatList), function () {
        return _error_2(_self, "Float64Array: invalid input");
      });
      return _uncheckedFloat64Array_1(_floatList);
    });
  },
], [
  ["uncheckedFloat64Array"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBuZXcgRmxvYXQ2NEFycmF5KHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return new Float64Array(p1);
  },
]]);
_declareMethodList_3(["Range"], "Float64Array", [[
  ["Float64Array", "rangeToFloat64Array"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkRmxvYXQ2NEFycmF5KAoJCQlMaXN0KHNlbGYpCgkJKQoJfQ==",
  function (_self) {
    return _uncheckedFloat64Array_1(_List_1(_self));
  },
]]);
