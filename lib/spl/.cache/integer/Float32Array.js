_declareType_6(
  "Float32Array",
  true,
  "Float32Array",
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
_declareMethodList_3(["Float32Array"], "Float32Array", [[
  ["atIfAbsent"],
  ["self", "index", "ifAbsent/0"],
  "eyA6c2VsZiA6aW5kZXggOmlmQWJzZW50LzAgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgemVyb0luZGV4ID0gc2wuYXJyYXlDaGVja0luZGV4KF9zZWxmLCBfaW5kZXgpOwoJCWlmKHplcm9JbmRleCAhPSAtMS4wKSB7CgkJCXJldHVybiBzbC5mbG9hdChfc2VsZlt6ZXJvSW5kZXhdKTsKCQl9CgkJPgoJCWlmQWJzZW50KCkKCX0=",
  sl.annotateFunction(function (_self, _index, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _index, _ifAbsent_0",
    ); /* Primitive */
    const zeroIndex = sl.arrayCheckIndex(_self, _index);
    if (zeroIndex != -1.0) {
      return sl.float(_self[zeroIndex]);
    }
    /* Statements */
    return _ifAbsent_0();
  }, ["self", "index", "ifAbsent/0"]),
], [
  ["buffer"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuYnVmZmVyOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.buffer;
  }, ["self"]),
], [
  ["collect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJaWYoX2FGdW5jdGlvbl8xIGluc3RhbmNlb2YgRnVuY3Rpb24pIHsKCQkJcmV0dXJuIF9zZWxmLm1hcCgKCQkJCWZ1bmN0aW9uKGVsZW1lbnQsIF91bnVzZWRJbmRleCwgX3VudXNlZEFycmF5KSB7CgkJCQkJcmV0dXJuIF9hRnVuY3Rpb25fMSgKCQkJCQkJc2wuZmxvYXQoZWxlbWVudCkKCQkJCQkpOwoJCQkJfQoJCQkpOwoJCX0KCQk+CgkJc2VsZi5lcnJvcignY29sbGVjdDogbm90IGEgZnVuY3Rpb24nKQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Primitive */
    if (_aFunction_1 instanceof Function) {
      return _self.map(
        function (element, _unusedIndex, _unusedArray) {
          return _aFunction_1(
            sl.float(element),
          );
        },
      );
    }
    /* Statements */
    return _error_2(_self, "collect: not a function");
  }, ["self", "aFunction/1"]),
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJX3NlbGYuZm9yRWFjaCgKCQkJZnVuY3Rpb24oaXRlbSwgX3VudXNlZEluZGV4LCBfdW51c2VkQXJyYXkpIHsKCQkJCXJldHVybiBfYUZ1bmN0aW9uXzEoCgkJCQkJc2wuZmxvYXQoaXRlbSkKCQkJCSkKCQkJfQoJCSk7CgkJPgoJCW5pbAoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Primitive */
    _self.forEach(
      function (item, _unusedIndex, _unusedArray) {
        return _aFunction_1(
          sl.float(item),
        );
      },
    );
    /* Statements */
    return null;
  }, ["self", "aFunction/1"]),
], [
  ["encode"],
  ["self", "littleEndian"],
  "eyA6c2VsZiA6bGl0dGxlRW5kaWFuIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBzYy5lbmNvZGVGbG9hdDMyQXJyYXkoX3NlbGYsIF9saXR0bGVFbmRpYW4pOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _littleEndian) {
    /* Primitive */
    return sc.encodeFloat32Array(_self, _littleEndian);
  }, ["self", "littleEndian"]),
], [
  ["putInPlace"],
  ["self", "index", "anObject"],
  "eyA6c2VsZiA6aW5kZXggOmFuT2JqZWN0IHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHplcm9JbmRleCA9IHNsLmFycmF5Q2hlY2tJbmRleChfc2VsZiwgX2luZGV4KTsKCQljb25zdCBhRmxvYXQgPSBzbC50b0Zsb2F0KF9hbk9iamVjdCk7CgkJaWYoemVyb0luZGV4ICE9IC0xLjApIHsKCQkJX3NlbGZbemVyb0luZGV4XSA9IGFGbG9hdDsKCQkJcmV0dXJuIF9hbk9iamVjdDsKCQl9CgkJPgoJCXNlbGYuZXJyb3JJbnZhbGlkSW5kZXgoJ3B1dCE6IGludmFsaWQgaW5kZXggb3IgdmFsdWUgbm90IGEgZmxvYXQnLCBbaW5kZXgsIGFuT2JqZWN0XSkKCX0=",
  sl.annotateFunction(function (_self, _index, _anObject) {
    /* Primitive */
    const zeroIndex = sl.arrayCheckIndex(_self, _index);
    const aFloat = sl.toFloat(_anObject);
    if (zeroIndex != -1.0) {
      _self[zeroIndex] = aFloat;
      return _anObject;
    }
    /* Statements */
    return _errorInvalidIndex_3(
      _self,
      "put!: invalid index or value not a float",
      [_index, _anObject],
    );
  }, ["self", "index", "anObject"]),
], [
  ["reverseInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucmV2ZXJzZSgpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.reverse();
  }, ["self"]),
], [
  ["shallowCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IEZsb2F0MzJBcnJheShfc2VsZik7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Float32Array(_self);
  }, ["self"]),
], [
  ["species"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl6ZXJvRmxvYXQzMkFycmF5LzEKCX0=",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return _zeroFloat32Array_1;
  }, ["unused"]),
], [
  ["storageType"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQknRmxvYXQzMicKCX0=",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return "Float32";
  }, ["unused"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Float32Array", [[
  ["Float32Array", "constantFloat64Array"],
  ["n", "x"],
  "eyA6biA6eCB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IEZsb2F0MzJBcnJheSgKCQkJc2wudG9GbG9hdChfbikKCQkpLmZpbGwoCgkJCXNsLnRvRmxvYXQoX3gpCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_n, _x) {
    /* Primitive */
    return new Float32Array(
      sl.toFloat(_n),
    ).fill(
      sl.toFloat(_x),
    );
  }, ["n", "x"]),
], [
  ["zeroFloat32Array"],
  ["n"],
  "eyA6biB8CgkJRmxvYXQzMkFycmF5KG4sIDAuMCkKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _Float32Array_2(_n, 0.0);
  }, ["n"]),
]]);
_declareMethodList_3(["ArrayBuffer"], "Float32Array", [[
  ["arrayBufferToFloat32Array"],
  ["self", "byteOffset", "size"],
  "eyA6c2VsZiA6Ynl0ZU9mZnNldCA6c2l6ZSB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IEZsb2F0MzJBcnJheSgKCQkJX3NlbGYsCgkJCXNsLnRvRmxvYXQoX2J5dGVPZmZzZXQpLAoJCQlzbC50b0Zsb2F0KF9zaXplKQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _byteOffset, _size) {
    /* Primitive */
    return new Float32Array(
      _self,
      sl.toFloat(_byteOffset),
      sl.toFloat(_size),
    );
  }, ["self", "byteOffset", "size"]),
]]);
_declareMethodList_3(["List"], "Float32Array", [[
  ["Float32Array", "listToFloat32Array"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6YUxpc3QgfAoJCQlsZXQgZmxvYXRMaXN0ID0gRmxvYXQoYUxpc3QpOwoJCQlmbG9hdExpc3QuaXNGbG9hdFZlY3Rvci5pZiB7CgkJCQlmbG9hdExpc3QudW5jaGVja2VkRmxvYXQzMkFycmF5CgkJCX0gewoJCQkJc2VsZi5lcnJvcignTGlzdD4+RmxvYXQzMkFycmF5JykKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_aList) {
        /* Statements */
        let _floatList = _Float_1(_aList);
        return _if_3(
          _isFloatVector_1(_floatList),
          sl.annotateFunction(function () {
            /* Statements */
            return _uncheckedFloat32Array_1(_floatList);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "List>>Float32Array");
          }, []),
        );
      }, ["aList"]),
    );
  }, ["self"]),
], [
  ["uncheckedFloat32Array"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IEZsb2F0MzJBcnJheShfc2VsZik7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Float32Array(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["Range"], "Float32Array", [[
  ["Float32Array", "rangeToFloat32Array"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQzMkFycmF5KHNlbGYuTGlzdCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Float32Array_1(_List_1(_self));
  }, ["self"]),
]]);
