_declareType_6("Promise", true, "Promise", ["@Object"], [], null);
_declareMethodList_3(["Promise"], "Promise", [[
  ["finally"],
  ["self", "aFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzAgfAoJCTxwcmltaXRpdmU6CS8qIChQcm9taXNlLCBGdW5jdGlvbikgLT4gUHJvbWlzZSAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfYUZ1bmN0aW9uXzA7CgkJcmV0dXJuIHAxLmZpbmFsbHkocDIpOwoJCT4KCX0=",
  function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    );
    const p1 = _self;
    const p2 = _aFunction_0;
    return p1.finally(p2);
  },
], [
  ["onRejection"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CS8qIChQcm9taXNlLCBGdW5jdGlvbikgLT4gUHJvbWlzZSAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfYUZ1bmN0aW9uXzE7CgkJcmV0dXJuIHAxLmNhdGNoKHAyKTsKCQk+Cgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );
    const p1 = _self;
    const p2 = _aFunction_1;
    return p1.catch(p2);
  },
], [
  ["then"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CS8qIChQcm9taXNlLCBGdW5jdGlvbikgLT4gUHJvbWlzZSAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfYUZ1bmN0aW9uXzE7CgkJcmV0dXJuIHAxLnRoZW4ocDIpOwoJCT4KCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );
    const p1 = _self;
    const p2 = _aFunction_1;
    return p1.then(p2);
  },
], [
  ["thenElse"],
  ["self", "onResolve/1", "onReject/1"],
  "eyA6c2VsZiA6b25SZXNvbHZlLzEgOm9uUmVqZWN0LzEgfAoJCTxwcmltaXRpdmU6CS8qIChQcm9taXNlLCBGdW5jdGlvbiwgRnVuY3Rpb24pIC0+IFByb21pc2UgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29uUmVzb2x2ZV8xOwoJCWNvbnN0IHAzID0gX29uUmVqZWN0XzE7CgkJcmV0dXJuIHAxLnRoZW4ocDIsIHAzKTsKCQk+Cgl9",
  function (_self, _onResolve_1, _onReject_1) {
    sl.splArityCheck(
      _onResolve_1,
      1,
      "Function definition: _self, _onResolve_1, _onReject_1",
    );
    sl.splArityCheck(
      _onReject_1,
      1,
      "Function definition: _self, _onResolve_1, _onReject_1",
    );
    const p1 = _self;
    const p2 = _onResolve_1;
    const p3 = _onReject_1;
    return p1.then(p2, p3);
  },
]]);
_declareMethodList_3(["Function"], "Promise", [[
  ["Promise"],
  ["self/2"],
  "eyA6c2VsZi8yIHwKCQk8cHJpbWl0aXZlOgkvKiAoRnVuY3Rpb24pIC0+IFByb21pc2UgKi8KCQljb25zdCBwMSA9IF9zZWxmXzI7CgkJcmV0dXJuIG5ldyBQcm9taXNlKHAxKTsKCQk+Cgl9",
  function (_self_2) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2",
    );
    const p1 = _self_2;
    return new Promise(p1);
  },
]]);
_declareMethodList_3(["List"], "Promise", [[
  ["allFulfilled"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFByb21pc2VbXSkgLT4gUHJvbWlzZSAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIFByb21pc2UuYWxsKHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return Promise.all(p1);
  },
], [
  ["allSettled"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFByb21pc2VbXSkgLT4gUHJvbWlzZSAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIFByb21pc2UuYWxsU2V0dGxlZChwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return Promise.allSettled(p1);
  },
], [
  ["anyFulfilled"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFByb21pc2VbXSkgLT4gUHJvbWlzZSAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIFByb21pc2UuYW55KHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return Promise.any(p1);
  },
], [
  ["anySettled"],
  ["self"],
  "eyA6c2VsZiB8CS8qIChQcm9taXNlW10pIC0+IFByb21pc2UgKi8KCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIFByb21pc2UucmFjZShwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return Promise.race(p1);
  },
]]);
_declareMethodList_3(["Error"], "Promise", [[
  ["rejectedPromise"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEVycm9yKSAtPiBQcm9taXNlICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gUHJvbWlzZS5yZWplY3QocDEpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return Promise.reject(p1);
  },
]]);
_declareMethodList_3(["@Object"], "Promise", [[
  ["resolvedPromise"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEBPYmplY3QpIC0+IFByb21pc2UgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBQcm9taXNlLnJlc29sdmUocDEpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return Promise.resolve(p1);
  },
]]);
_declareMethodList_3(["Promise"], "Promise", [[
  ["drawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50aGVuRWxzZSB7IDpyZXN1bHQgfAoJCQlyZXN1bHQuZHJhd2luZwoJCX0geyA6ZXJyIHwKCQkJc2VsZi5lcnJvcignUHJvbWlzZT4+ZHJhd2luZycsIFtlcnJdKQoJCX0KCX0=",
  function (_self) {
    return _thenElse_3(_self, function (_result) {
      return _drawing_1(_result);
    }, function (_err) {
      return _error_3(_self, "Promise>>drawing", [_err]);
    });
  },
], [
  ["show"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50aGVuRWxzZSB7IDpyZXN1bHQgfAoJCQlyZXN1bHQuc2hvdwoJCX0geyA6ZXJyIHwKCQkJc2VsZi5lcnJvcignUHJvbWlzZT4+c2hvdycsIFtlcnJdKQoJCX0KCX0=",
  function (_self) {
    return _thenElse_3(_self, function (_result) {
      return _show_1(_result);
    }, function (_err) {
      return _error_3(_self, "Promise>>show", [_err]);
    });
  },
], [
  ["writePng"],
  ["self", "fileName"],
  "eyA6c2VsZiA6ZmlsZU5hbWUgfAoJCXNlbGYudGhlbkVsc2UgeyA6cmVzdWx0IHwKCQkJcmVzdWx0LndyaXRlUG5nKGZpbGVOYW1lKQoJCX0geyA6ZXJyIHwKCQkJc2VsZi5lcnJvcignUHJvbWlzZT4+d3JpdGVQbmcnLCBbZXJyXSkKCQl9Cgl9",
  function (_self, _fileName) {
    return _thenElse_3(_self, function (_result) {
      return _writePng_2(_result, _fileName);
    }, function (_err) {
      return _error_3(_self, "Promise>>writePng", [_err]);
    });
  },
], [
  ["writeSvg"],
  ["self", "fileName"],
  "eyA6c2VsZiA6ZmlsZU5hbWUgfAoJCXNlbGYudGhlbkVsc2UgeyA6cmVzdWx0IHwKCQkJcmVzdWx0LndyaXRlU3ZnKGZpbGVOYW1lKQoJCX0geyA6ZXJyIHwKCQkJc2VsZi5lcnJvcignUHJvbWlzZT4+d3JpdGVTdmcnLCBbZXJyXSkKCQl9Cgl9",
  function (_self, _fileName) {
    return _thenElse_3(_self, function (_result) {
      return _writeSvg_2(_result, _fileName);
    }, function (_err) {
      return _error_3(_self, "Promise>>writeSvg", [_err]);
    });
  },
]]);
