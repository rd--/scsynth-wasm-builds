/*  Requires: ArrayBuffer BinaryLargeObject ByteArray Float32Array Float64Array String  */

_declareType_6("Response", true, "Response", ["@Object"], [], null);
_declareMethodList_3(["Response"], "Response", [[
  ["arrayBuffer"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFJlc3BvbnNlKSAtPiBQcm9taXNlPEFycmF5QnVmZmVyPiAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHAxLmFycmF5QnVmZmVyKCk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.arrayBuffer();
  },
], [
  ["binaryLargeObject"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFJlc3BvbnNlKSAtPiBQcm9taXNlPEJpbmFyeUxhcmdlT2JqZWN0PiAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHAxLmJsb2IoKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1.blob();
  },
], [
  ["body"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFJlc3BvbnNlKSAtPiBSZWFkYWJsZVN0cmVhbSAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHAxLmJvZHk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.body;
  },
], [
  ["byteArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogLyogKFJlc3BvbnNlKSAtPiBQcm9taXNlPEJ5dGVBcnJheT4gKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS5hcnJheUJ1ZmZlcigpLnRoZW4oCgkJCWZ1bmN0aW9uKHgpIHsKCQkJCXJldHVybiBuZXcgVWludDhBcnJheSh4KTsKCQkJfQoJCSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.arrayBuffer().then(
      function (x) {
        return new Uint8Array(x);
      },
    );
  },
], [
  ["clone"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogLyogKFJlc3BvbnNlKSAtPiBSZXNwb25zZSAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHAxLmNsb25lKCk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.clone();
  },
], [
  ["headers"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogLyogKFJlc3BvbnNlKSAtPiBIZWFkZXJzICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEuaGVhZGVyczsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1.headers;
  },
], [
  ["isBodyUsed"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogLyogKFJlc3BvbnNlKSAtPiBCb29sZWFuICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEuYm9keVVzZWQ7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.bodyUsed;
  },
], [
  ["isOkay"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogLyogKFJlc3BvbnNlKSAtPiBCb29sZWFuICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEub2s7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.ok;
  },
], [
  ["json"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50ZXh0LnRoZW4ocGFyc2VKc29uLzEpCgl9",
  function (_self) {
    return _then_2(_text_1(_self), _parseJson_1);
  },
], [
  ["status"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogLyogKFJlc3BvbnNlKSAtPiBJbnRlZ2VyICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gQmlnSW50KHAxLnN0YXR1cyk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return BigInt(p1.status);
  },
], [
  ["statusText"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogLyogKFJlc3BvbnNlKSAtPiBTdHJpbmcgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS5zdGF0dXNUZXh0OwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.statusText;
  },
], [
  ["text"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogLyogKFJlc3BvbnNlKSAtPiBQcm9taXNlPFN0cmluZz4gKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS50ZXh0KCk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.text();
  },
], [
  ["toMimeType"],
  ["self", "mimeType", "onError/0"],
  "eyA6c2VsZiA6bWltZVR5cGUgOm9uRXJyb3IvMCB8CgkJbWltZVR5cGUuY2FzZU9mKAoJCQlbCgkJCQknYXBwbGljYXRpb24vanNvbicgLT4gewoJCQkJCXNlbGYuanNvbgoJCQkJfSwKCQkJCSdhcHBsaWNhdGlvbi9vY3RldC1zdHJlYW0nIC0+IHsKCQkJCQlzZWxmLmJ5dGVBcnJheQoJCQkJfSwKCQkJCSd0ZXh0L3BsYWluJyAtPiB7CgkJCQkJc2VsZi50ZXh0CgkJCQl9CgkJCV0KCQkpIHsKCQkJb25FcnJvcigpCgkJfQoJfQ==",
  function (_self, _mimeType, _onError_0) {
    sl.splArityCheck(
      _onError_0,
      0,
      "Function definition: _self, _mimeType, _onError_0",
    );

    return _caseOf_3(_mimeType, [
      _hyphenMinusGreaterThanSign_2("application/json", function () {
        return _json_1(_self);
      }),
      _hyphenMinusGreaterThanSign_2("application/octet-stream", function () {
        return _byteArray_1(_self);
      }),
      _hyphenMinusGreaterThanSign_2("text/plain", function () {
        return _text_1(_self);
      }),
    ], function () {
      return _onError_0();
    });
  },
], [
  ["toMimeType"],
  ["self", "mimeType"],
  "eyA6c2VsZiA6bWltZVR5cGUgfAoJCXNlbGYudG9NaW1lVHlwZShtaW1lVHlwZSkgewoJCQlzZWxmLmVycm9yKCdSZXNwb25zZT4+dG9NaW1lVHlwZTogdW5rbm93biBtaW1lVHlwZScsIFttaW1lVHlwZV0pCgkJfQoJfQ==",
  function (_self, _mimeType) {
    return _toMimeType_3(_self, _mimeType, function () {
      return _error_3(_self, "Response>>toMimeType: unknown mimeType", [
        _mimeType,
      ]);
    });
  },
], [
  ["type"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogLyogKFJlc3BvbnNlKSAtPiBTdHJpbmcgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS50eXBlOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.type;
  },
], [
  ["url"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogLyogKFJlc3BvbnNlKSAtPiBTdHJpbmcgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS51cmw7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.url;
  },
]]);
_declareMethodList_3(
  [
    "ArrayBuffer",
    "BinaryLargeObject",
    "ByteArray",
    "Float32Array",
    "Float64Array",
    "String",
  ],
  "Response",
  [[
    ["Response"],
    ["self", "options"],
    "eyA6c2VsZiA6b3B0aW9ucyB8CgkJPHByaW1pdGl2ZToJLyogKEJpbmFyeUxhcmdlT2JqZWN0LCBSZWNvcmQpIC0+IFJlc3BvbnNlICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9vcHRpb25zOwoJCXJldHVybiBuZXcgUmVzcG9uc2UocDEsIHAyKTsKCQk+Cgl9",
    function (_self, _options) {
      const p1 = _self;
      const p2 = _options;
      return new Response(p1, p2);
    },
  ], [
    ["Response"],
    ["self"],
    "eyA6c2VsZiB8CgkJUmVzcG9uc2UoCgkJCXNlbGYsCgkJCSgKCQkJCXN0YXR1czogMjAwLjAsCgkJCQlzdGF0dXNUZXh0OiAnJywKCQkJCWhlYWRlcnM6IFJlY29yZCgpCgkJCSkKCQkpCgl9",
    function (_self) {
      return _Response_2(
        _self,
        _Record_1([["status", 200.0], ["statusText", ""], [
          "headers",
          _Record_0(),
        ]]),
      );
    },
  ]],
);
