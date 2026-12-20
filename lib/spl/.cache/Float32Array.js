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
  "eyA6c2VsZiA6aW5kZXggOmlmQWJzZW50LzAgfAoJCTxwcmltaXRpdmU6CS8qIChGbG9hdDMyQXJyYXksIEludGVnZXIsIEZ1bmN0aW9uKSAtPiBGbG9hdCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfaW5kZXg7CgkJY29uc3QgemVyb0luZGV4ID0gc2wuYXJyYXlDaGVja0luZGV4KHAxLCBwMik7CgkJaWYoemVyb0luZGV4ICE9IC0xLjApIHsKCQkJcmV0dXJuIHAxW3plcm9JbmRleF07CgkJfQoJCT4KCQlpZkFic2VudCgpCgl9",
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
  ["buffer"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS5idWZmZXI7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.buffer;
  },
], [
  ["collect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9hRnVuY3Rpb25fMTsKCQljb25zdCBmID0gKGl0ZW0sIF91bnVzZWRJbmRleCwgX3VudXNlZEFycmF5KSA9PiBwMihpdGVtKTsKCQlyZXR1cm4gcDEubWFwKGYpOwoJCT4KCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );
    const p1 = _self;
    const p2 = _aFunction_1;
    const f = (item, _unusedIndex, _unusedArray) => p2(item);
    return p1.map(f);
  },
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9hRnVuY3Rpb25fMTsKCQljb25zdCBmID0gKGl0ZW0sIF91bnVzZWRJbmRleCwgX3VudXNlZEFycmF5KSA9PiBwMihpdGVtKTsKCQlwMS5mb3JFYWNoKGYpOwoJCT4KCQluaWwKCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );
    const p1 = _self;
    const p2 = _aFunction_1;
    const f = (item, _unusedIndex, _unusedArray) => p2(item);
    p1.forEach(f);
    return null;
  },
], [
  ["encode"],
  ["self", "littleEndian"],
  "eyA6c2VsZiA6bGl0dGxlRW5kaWFuIHwKCQk8cHJpbWl0aXZlOgkvKiAoRmxvYXQzMkFycmF5LCBCb29sZWFuKSAtPiBCeXRlQXJyYXkgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2xpdHRsZUVuZGlhbjsKCQlyZXR1cm4gc2MuZW5jb2RlRmxvYXQzMkFycmF5KHAxLCBwMik7CgkJPgoJfQ==",
  function (_self, _littleEndian) {
    const p1 = _self;
    const p2 = _littleEndian;
    return sc.encodeFloat32Array(p1, p2);
  },
], [
  ["putInPlace"],
  ["self", "index", "aFloat"],
  "eyA6c2VsZiA6aW5kZXggOmFGbG9hdCB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2luZGV4OwoJCWNvbnN0IHAzID0gX2FGbG9hdDsKCQlpZiAoc2wuaXNKc0Zsb2F0KHAzKSkgewoJCQljb25zdCB6ZXJvSW5kZXggPSBzbC5hcnJheUNoZWNrSW5kZXgocDEsIHAyKTsKCQkJaWYoemVyb0luZGV4ICE9IC0xLjApIHsKCQkJCXAxW3plcm9JbmRleF0gPSBwMzsKCQkJCXJldHVybiBwMzsKCQkJfQoJCX0KCQk+CgkJc2VsZi5lcnJvckludmFsaWRJbmRleCgncHV0ITogaW52YWxpZCBpbmRleCBvciB2YWx1ZSBub3QgYSBmbG9hdCcsIFtpbmRleCwgYUZsb2F0XSkKCX0=",
  function (_self, _index, _aFloat) {
    const p1 = _self;
    const p2 = _index;
    const p3 = _aFloat;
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
      [_index, _aFloat],
    );
  },
], [
  ["reverseInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCXAxLnJldmVyc2UoKTsKCQk+CgkJc2VsZgoJfQ==",
  function (_self) {
    const p1 = _self;
    p1.reverse();
    return _self;
  },
], [
  ["shallowCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBuZXcgRmxvYXQzMkFycmF5KHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return new Float32Array(p1);
  },
], [
  ["species"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl6ZXJvRmxvYXQzMkFycmF5LzEKCX0=",
  function (_unused) {
    return _zeroFloat32Array_1;
  },
], [
  ["storageType"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQknRmxvYXQzMicKCX0=",
  function (_unused) {
    return "Float32";
  },
]]);
_declareMethodList_3(["Integer"], "Float32Array", [[
  ["Float32Array", "constantFloat32Array"],
  ["self", "aFloat"],
  "eyA6c2VsZiA6YUZsb2F0IHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfYUZsb2F0OwoJCWlmIChzbC5pc0pzRmxvYXQocDIpKSB7CgkJCXJldHVybiBuZXcgRmxvYXQzMkFycmF5KE51bWJlcihwMSkpLmZpbGwocDIpOwoJCX0KCQk+CgkJc2VsZi5lcnJvcignSW50ZWdlcj4+RmxvYXQzMkFycmF5OiBub3QgRmxvYXQnLCBbYUZsb2F0XSkKCX0=",
  function (_self, _aFloat) {
    const p1 = _self;
    const p2 = _aFloat;
    if (sl.isJsFloat(p2)) {
      return new Float32Array(Number(p1)).fill(p2);
    }
    return _error_3(_self, "Integer>>Float32Array: not Float", [_aFloat]);
  },
], [
  ["zeroFloat32Array"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQzMkFycmF5KHNlbGYsIDAuMCkKCX0=",
  function (_self) {
    return _Float32Array_2(_self, 0.0);
  },
]]);
_declareMethodList_3(["ArrayBuffer"], "Float32Array", [[
  ["arrayBufferToFloat32Array"],
  ["self", "byteOffset", "size"],
  "eyA6c2VsZiA6Ynl0ZU9mZnNldCBTbWFsbEludGVnZXIgOnNpemUgU21hbGxJbnRlZ2VyIHwKCQlzZWxmLnVuY2hlY2tlZEFycmF5QnVmZmVyVG9GbG9hdDMyQXJyYXkoYnl0ZU9mZnNldCwgc2l6ZSkKCX0=",
  function (_self, _byteOffset, _size) {
    _byteOffset = _SmallInteger_1(_byteOffset);
    _size = _SmallInteger_1(_size);
    return _uncheckedArrayBufferToFloat32Array_3(_self, _byteOffset, _size);
  },
], [
  ["uncheckedArrayBufferToFloat32Array"],
  ["self", "byteOffset", "size"],
  "eyA6c2VsZiA6Ynl0ZU9mZnNldCA6c2l6ZSB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2J5dGVPZmZzZXQ7CgkJY29uc3QgcDMgPSBfc2l6ZTsKCQlyZXR1cm4gbmV3IEZsb2F0MzJBcnJheShwMSwgcDIsIHAzKTsKCQk+Cgl9",
  function (_self, _byteOffset, _size) {
    const p1 = _self;
    const p2 = _byteOffset;
    const p3 = _size;
    return new Float32Array(p1, p2, p3);
  },
]]);
_declareMethodList_3(["List"], "Float32Array", [[
  ["Float32Array", "listToFloat32Array"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6diBGbG9hdFZlY3RvciB8CgkJCXYudW5jaGVja2VkRmxvYXQzMkFycmF5CgkJfQoJfQ==",
  function (_self) {
    return _atVectorOrElementwise_2(_self, function (_v) {
      _v = _FloatVector_1(_v);
      return _uncheckedFloat32Array_1(_v);
    });
  },
], [
  ["uncheckedFloat32Array"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBuZXcgRmxvYXQzMkFycmF5KHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return new Float32Array(p1);
  },
]]);
_declareMethodList_3(["Range"], "Float32Array", [[
  ["Float32Array", "rangeToFloat32Array"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQzMkFycmF5KHNlbGYuTGlzdCkKCX0=",
  function (_self) {
    return _Float32Array_1(_List_1(_self));
  },
]]);
