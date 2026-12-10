_declareType_6("Promise", true, "Promise", ["@Object"], [], null);
_declareMethodList_3(["Promise"], "Promise", [[
  ["finally"],
  ["self", "aFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzAgfAoJCTxwcmltaXRpdmU6IHJldHVybiBfc2VsZi5maW5hbGx5KF9hRnVuY3Rpb25fMCk7PgoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    ); /* Primitive */
    return _self.finally(_aFunction_0);
  }, ["self", "aFunction/0"]),
], [
  ["onRejection"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6IHJldHVybiBfc2VsZi5jYXRjaChfYUZ1bmN0aW9uXzEpOz4KCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Primitive */
    return _self.catch(_aFunction_1);
  }, ["self", "aFunction/1"]),
], [
  ["then"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6IHJldHVybiBfc2VsZi50aGVuKF9hRnVuY3Rpb25fMSk7PgoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Primitive */
    return _self.then(_aFunction_1);
  }, ["self", "aFunction/1"]),
], [
  ["thenElse"],
  ["self", "onResolve/1", "onReject/1"],
  "eyA6c2VsZiA6b25SZXNvbHZlLzEgOm9uUmVqZWN0LzEgfAoJCTxwcmltaXRpdmU6IHJldHVybiBfc2VsZi50aGVuKF9vblJlc29sdmVfMSwgX29uUmVqZWN0XzEpOz4KCX0=",
  sl.annotateFunction(function (_self, _onResolve_1, _onReject_1) {
    sl.splArityCheck(
      _onResolve_1,
      1,
      "Function definition: _self, _onResolve_1, _onReject_1",
    );
    sl.splArityCheck(
      _onReject_1,
      1,
      "Function definition: _self, _onResolve_1, _onReject_1",
    ); /* Primitive */
    return _self.then(_onResolve_1, _onReject_1);
  }, ["self", "onResolve/1", "onReject/1"]),
]]);
_declareMethodList_3(["Function"], "Promise", [[
  ["Promise"],
  ["self/2"],
  "eyA6c2VsZi8yIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gbmV3IFByb21pc2UoX3NlbGZfMik7PgoJfQ==",
  sl.annotateFunction(function (_self_2) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2",
    ); /* Primitive */
    return new Promise(_self_2);
  }, ["self/2"]),
]]);
_declareMethodList_3(["List"], "Promise", [[
  ["allFulfilled"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIFByb21pc2UuYWxsKF9zZWxmKTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Promise.all(_self);
  }, ["self"]),
], [
  ["allSettled"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIFByb21pc2UuYWxsU2V0dGxlZChfc2VsZik7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Promise.allSettled(_self);
  }, ["self"]),
], [
  ["anyFulfilled"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIFByb21pc2UuYW55KF9zZWxmKTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Promise.any(_self);
  }, ["self"]),
], [
  ["anySettled"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIFByb21pc2UucmFjZShfc2VsZik7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Promise.race(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["Error"], "Promise", [[
  ["rejectedPromise"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIFByb21pc2UucmVqZWN0KF9zZWxmKTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Promise.reject(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["@Object"], "Promise", [[
  ["resolvedPromise"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIFByb21pc2UucmVzb2x2ZShfc2VsZik7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Promise.resolve(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["Promise"], "Promise", [[
  ["drawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50aGVuIHsgOnJlc3VsdCB8CgkJCXJlc3VsdC5kcmF3aW5nCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _then_2(
      _self,
      sl.annotateFunction(function (_result) {
        /* Statements */
        return _drawing_1(_result);
      }, ["result"]),
    );
  }, ["self"]),
], [
  ["show"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50aGVuRWxzZSB7IDpyZXN1bHQgfAoJCQlyZXN1bHQuc2hvdwoJCX0geyA6ZXJyIHwKCQkJc2VsZi5lcnJvcignc2hvdycsIFtlcnJdKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _thenElse_3(
      _self,
      sl.annotateFunction(function (_result) {
        /* Statements */
        return _show_1(_result);
      }, ["result"]),
      sl.annotateFunction(function (_err) {
        /* Statements */
        return _error_3(_self, "show", [_err]);
      }, ["err"]),
    );
  }, ["self"]),
], [
  ["writePng"],
  ["self", "fileName"],
  "eyA6c2VsZiA6ZmlsZU5hbWUgfAoJCXNlbGYudGhlbkVsc2UgeyA6cmVzdWx0IHwKCQkJcmVzdWx0LndyaXRlUG5nKGZpbGVOYW1lKQoJCX0geyA6ZXJyIHwKCQkJc2VsZi5lcnJvcignd3JpdGVQbmcnLCBbZXJyXSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _fileName) {
    /* Statements */
    return _thenElse_3(
      _self,
      sl.annotateFunction(function (_result) {
        /* Statements */
        return _writePng_2(_result, _fileName);
      }, ["result"]),
      sl.annotateFunction(function (_err) {
        /* Statements */
        return _error_3(_self, "writePng", [_err]);
      }, ["err"]),
    );
  }, ["self", "fileName"]),
], [
  ["writeSvg"],
  ["self", "fileName"],
  "eyA6c2VsZiA6ZmlsZU5hbWUgfAoJCXNlbGYudGhlbkVsc2UgeyA6cmVzdWx0IHwKCQkJcmVzdWx0LndyaXRlU3ZnKGZpbGVOYW1lKQoJCX0geyA6ZXJyIHwKCQkJc2VsZi5lcnJvcignd3JpdGVTdmcnLCBbZXJyXSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _fileName) {
    /* Statements */
    return _thenElse_3(
      _self,
      sl.annotateFunction(function (_result) {
        /* Statements */
        return _writeSvg_2(_result, _fileName);
      }, ["result"]),
      sl.annotateFunction(function (_err) {
        /* Statements */
        return _error_3(_self, "writeSvg", [_err]);
      }, ["err"]),
    );
  }, ["self", "fileName"]),
]]);
