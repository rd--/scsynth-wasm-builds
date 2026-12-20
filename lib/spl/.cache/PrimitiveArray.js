/*  Requires: ByteArray Float32Array Float64Array  */

_declareMethodList_3(
  ["ByteArray", "Float32Array", "Float64Array"],
  "PrimitiveArray",
  [[
    ["BinaryLargeObject"],
    ["self", "options"],
    "eyA6c2VsZiA6b3B0aW9ucyB8CgkJQmluYXJ5TGFyZ2VPYmplY3QoW3NlbGZdLCBvcHRpb25zKQoJfQ==",
    function (_self, _options) {
      return _BinaryLargeObject_2([_self], _options);
    },
  ], [
    ["BinaryLargeObject"],
    ["self"],
    "eyA6c2VsZiB8CgkJQmluYXJ5TGFyZ2VPYmplY3QoW3NlbGZdLCBSZWNvcmQoKSkKCX0=",
    function (_self) {
      return _BinaryLargeObject_2([_self], _Record_0());
    },
  ], [
    ["List", "arrayToList"],
    ["self"],
    "eyA6c2VsZiB8CgkJTGlzdChzZWxmLnNpemUsIG5pbCkuZmlsbEZyb20hKHNlbGYpCgl9",
    function (_self) {
      return _fillFromInPlace_2(_List_2(_size_1(_self), null), _self);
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
    ["sortInPlace"],
    ["self"],
    "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCXAxLnNvcnQoKTsKCQk+CgkJc2VsZgoJfQ==",
    function (_self) {
      const p1 = _self;
      p1.sort();
      return _self;
    },
  ], [
    ["storeString"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ1VzaW5nKHN0b3JlU3RyaW5nLzEpCgl9",
    function (_self) {
      return _storeStringUsing_2(_self, _storeString_1);
    },
  ], [
    ["storeStringUsing"],
    ["self", "aFunction/1"],
    "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCSclKCUpJy5mb3JtYXQoCgkJCVsKCQkJCXNlbGYudHlwZU5hbWUsCgkJCQlMaXN0KHNlbGYpLnN0b3JlU3RyaW5nVXNpbmcoc3RvcmVTdHJpbmcvMSkKCQkJXQoJCSkKCX0=",
    function (_self, _aFunction_1) {
      sl.splArityCheck(
        _aFunction_1,
        1,
        "Function definition: _self, _aFunction_1",
      );

      return _format_2("%(%)", [
        _typeName_1(_self),
        _storeStringUsing_2(_List_1(_self), _storeString_1),
      ]);
    },
  ]],
);
_declareMethodList_3(
  ["ByteArray", "Float32Array", "Float64Array", "List"],
  "PrimitiveArray",
  [[
    ["uncheckedAt"],
    ["self", "index"],
    "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYudW5jaGVja2VkQXRJZkFic2VudChpbmRleCkgewoJCQluaWwKCQl9Cgl9",
    function (_self, _index) {
      return _uncheckedAtIfAbsent_3(_self, _index, function () {
        return null;
      });
    },
  ], [
    ["uncheckedAtIfAbsent"],
    ["self", "index", "ifAbsent/0"],
    "eyA6c2VsZiA6aW5kZXggOmlmQWJzZW50LzAgfAoJCXNlbGYudW5jaGVja2VkQXRJZlByZXNlbnRJZkFic2VudChpbmRleCwgaWRlbnRpdHkvMSkgewoJCQluaWwKCQl9Cgl9",
    function (_self, _index, _ifAbsent_0) {
      sl.splArityCheck(
        _ifAbsent_0,
        0,
        "Function definition: _self, _index, _ifAbsent_0",
      );

      return _uncheckedAtIfPresentIfAbsent_4(
        _self,
        _index,
        _identity_1,
        function () {
          return null;
        },
      );
    },
  ], [
    ["uncheckedAtIfPresentIfAbsent"],
    ["self", "index", "ifPresent/1", "ifAbsent/0"],
    "eyA6c2VsZiA6aW5kZXggOmlmUHJlc2VudC8xIDppZkFic2VudC8wIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfaW5kZXg7CgkJY29uc3QgcDMgPSBfaWZQcmVzZW50XzE7CgkJY29uc3QgemVyb0luZGV4ID0gc2wuYXJyYXlDaGVja0luZGV4KHAxLCBwMik7CgkJaWYgKHplcm9JbmRleCA+IC0xLjApIHsKCQkJbGV0IHIgPSBwMVt6ZXJvSW5kZXhdOwoJCQlpZiAociAhPT0gdW5kZWZpbmVkKSB7CgkJCQlyZXR1cm4gcDMocik7CgkJCX0KCQl9CgkJPgoJCWlmQWJzZW50KCkKCX0=",
    function (_self, _index, _ifPresent_1, _ifAbsent_0) {
      sl.splArityCheck(
        _ifPresent_1,
        1,
        "Function definition: _self, _index, _ifPresent_1, _ifAbsent_0",
      );
      sl.splArityCheck(
        _ifAbsent_0,
        0,
        "Function definition: _self, _index, _ifPresent_1, _ifAbsent_0",
      );
      const p1 = _self;
      const p2 = _index;
      const p3 = _ifPresent_1;
      const zeroIndex = sl.arrayCheckIndex(p1, p2);
      if (zeroIndex > -1.0) {
        let r = p1[zeroIndex];
        if (r !== undefined) {
          return p3(r);
        }
      }
      return _ifAbsent_0();
    },
  ], [
    ["uncheckedInsertAtInPlace"],
    ["self", "anObject", "index"],
    "eyA6c2VsZiA6YW5PYmplY3QgOmluZGV4IHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfYW5PYmplY3Q7CgkJY29uc3QgcDMgPSBOdW1iZXIoX2luZGV4KTsKCQlwMS5zcGxpY2UocDMgLSAxLjAsIDAuMCwgcDIpOwoJCT4KCQlhbk9iamVjdAoJfQ==",
    function (_self, _anObject, _index) {
      const p1 = _self;
      const p2 = _anObject;
      const p3 = Number(_index);
      p1.splice(p3 - 1.0, 0.0, p2);
      return _anObject;
    },
  ], [
    ["uncheckedPutInPlace"],
    ["self", "index", "anObject"],
    "eyA6c2VsZiA6aW5kZXggOmFuT2JqZWN0IHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBOdW1iZXIoX2luZGV4KTsKCQljb25zdCBwMyA9IF9hbk9iamVjdDsKCQlwMVtwMiAtIDEuMF0gPSBwMzsKCQk+CgkJYW5PYmplY3QKCX0=",
    function (_self, _index, _anObject) {
      const p1 = _self;
      const p2 = Number(_index);
      const p3 = _anObject;
      p1[p2 - 1.0] = p3;
      return _anObject;
    },
  ], [
    ["uncheckedPutByteInPlace"],
    ["self", "index", "aByte"],
    "eyA6c2VsZiA6aW5kZXggOmFCeXRlIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfaW5kZXg7CgkJY29uc3QgcDMgPSBOdW1iZXIoX2FCeXRlKTsKCQljb25zdCB6ZXJvSW5kZXggPSBzbC5hcnJheUNoZWNrSW5kZXgocDEsIHAyKTsKCQlpZih6ZXJvSW5kZXggPiAtMS4wICYmIHAzID49IDAuMCAmJiBwMyA8IDI1Ni4wKSB7CgkJCXAxW3plcm9JbmRleF0gPSBwMzsKCQkJcmV0dXJuIHAzOwoJCX0KCQk+CgkJc2VsZi5lcnJvcigndW5jaGVja2VkUHV0Qnl0ZSEnLCBbaW5kZXgsIGFCeXRlXSkKCX0=",
    function (_self, _index, _aByte) {
      const p1 = _self;
      const p2 = _index;
      const p3 = Number(_aByte);
      const zeroIndex = sl.arrayCheckIndex(p1, p2);
      if (zeroIndex > -1.0 && p3 >= 0.0 && p3 < 256.0) {
        p1[zeroIndex] = p3;
        return p3;
      }
      return _error_3(_self, "uncheckedPutByte!", [_index, _aByte]);
    },
  ], [
    ["uncheckedSortComparing"],
    ["self", "compareFunction/2"],
    "eyA6c2VsZiA6Y29tcGFyZUZ1bmN0aW9uLzIgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9jb21wYXJlRnVuY3Rpb25fMjsKCQljb25zdCBmID0gKHgsIHkpID0+IE51bWJlcihwMih4LCB5KSk7CgkJcmV0dXJuIHAxLnRvU29ydGVkKGYpOwoJCT4KCX0=",
    function (_self, _compareFunction_2) {
      sl.splArityCheck(
        _compareFunction_2,
        2,
        "Function definition: _self, _compareFunction_2",
      );
      const p1 = _self;
      const p2 = _compareFunction_2;
      const f = (x, y) => Number(p2(x, y));
      return p1.toSorted(f);
    },
  ], [
    ["uncheckedSortComparingInPlace"],
    ["self", "compareFunction/2"],
    "eyA6c2VsZiA6Y29tcGFyZUZ1bmN0aW9uLzIgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9jb21wYXJlRnVuY3Rpb25fMjsKCQljb25zdCBmID0gKHgsIHkpID0+IE51bWJlcihwMih4LCB5KSk7CgkJcDEuc29ydChmKTsKCQk+CgkJc2VsZgoJfQ==",
    function (_self, _compareFunction_2) {
      sl.splArityCheck(
        _compareFunction_2,
        2,
        "Function definition: _self, _compareFunction_2",
      );
      const p1 = _self;
      const p2 = _compareFunction_2;
      const f = (x, y) => Number(p2(x, y));
      p1.sort(f);
      return _self;
    },
  ]],
);
