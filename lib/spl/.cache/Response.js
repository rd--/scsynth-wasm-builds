_declareType_6("Response", true, "Response", ["@Object"], [], null);
_declareMethodList_3(["Response"], "Response", [[
  ["arrayBuffer"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuYXJyYXlCdWZmZXIoKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.arrayBuffer();
  }, ["self"]),
], [
  ["asMimeType"],
  ["self", "mimeType", "onError"],
  "eyA6c2VsZiA6bWltZVR5cGUgOm9uRXJyb3IgfAoJCW1pbWVUeXBlLmNhc2VPZihbCgkJCSdhcHBsaWNhdGlvbi9qc29uJyAtPiB7CgkJCQlzZWxmLmpzb24KCQkJfSwKCQkJJ2FwcGxpY2F0aW9uL29jdGV0LXN0cmVhbScgLT4gewoJCQkJc2VsZi5ieXRlQXJyYXkKCQkJfSwKCQkJJ3RleHQvcGxhaW4nIC0+IHsKCQkJCXNlbGYudGV4dAoJCQl9CgkJXSkgewoJCQlvbkVycm9yLmN1bGwoCgkJCQlFcnJvcignUmVzcG9uc2U+PmFzTWltZVR5cGU6IHVua25vd24gbWltZVR5cGU6ICcgKysgbWltZVR5cGUpCgkJCSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _mimeType, _onError) {
    /* Statements */
    return _caseOf_3(
      _mimeType,
      [
        _hyphenMinusGreaterThanSign_2(
          "application/json",
          sl.annotateFunction(function () {
            /* Statements */
            return _json_1(_self);
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "application/octet-stream",
          sl.annotateFunction(function () {
            /* Statements */
            return _byteArray_1(_self);
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "text/plain",
          sl.annotateFunction(function () {
            /* Statements */
            return _text_1(_self);
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _cull_2(
          _onError,
          _Error_1(
            _plusSignPlusSign_2(
              "Response>>asMimeType: unknown mimeType: ",
              _mimeType,
            ),
          ),
        );
      }, []),
    );
  }, ["self", "mimeType", "onError"]),
], [
  ["asMimeType"],
  ["self", "mimeType"],
  "eyA6c2VsZiA6bWltZVR5cGUgfAoJCXNlbGYuYXNNaW1lVHlwZShtaW1lVHlwZSkgeyA6ZXJyIHwKCQkJc2VsZi5lcnJvcihlcnIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _mimeType) {
    /* Statements */
    return _asMimeType_3(
      _self,
      _mimeType,
      sl.annotateFunction(function (_err) {
        /* Statements */
        return _error_2(_self, _err);
      }, ["err"]),
    );
  }, ["self", "mimeType"]),
], [
  ["binaryLargeObject"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuYmxvYigpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.blob();
  }, ["self"]),
], [
  ["body"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuYm9keTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.body;
  }, ["self"]),
], [
  ["bodyUsed"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuYm9keVVzZWQ7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.bodyUsed;
  }, ["self"]),
], [
  ["byteArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuYXJyYXlCdWZmZXIoKS50aGVuKGZ1bmN0aW9uKGIpIHsKCQkJcmV0dXJuIG5ldyBVaW50OEFycmF5KGIpOwoJCX0pOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.arrayBuffer().then(function (b) {
      return new Uint8Array(b);
    });
  }, ["self"]),
], [
  ["clone"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY2xvbmUoKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.clone();
  }, ["self"]),
], [
  ["headers"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaGVhZGVyczsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.headers;
  }, ["self"]),
], [
  ["json"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuanNvbigpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.json();
  }, ["self"]),
], [
  ["ok"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYub2s7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.ok;
  }, ["self"]),
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydvayddCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return ["ok"];
  }, ["self"]),
], [
  ["status"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc3RhdHVzOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.status;
  }, ["self"]),
], [
  ["statusText"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc3RhdHVzVGV4dDsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.statusText;
  }, ["self"]),
], [
  ["text"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudGV4dCgpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.text();
  }, ["self"]),
], [
  ["type"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudHlwZTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.type;
  }, ["self"]),
], [
  ["url"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudXJsOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.url;
  }, ["self"]),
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
    "eyA6c2VsZiA6b3B0aW9ucyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IFJlc3BvbnNlKF9zZWxmLCBfb3B0aW9ucyk7CgkJPgoJfQ==",
    sl.annotateFunction(function (_self, _options) {
      /* Primitive */
      return new Response(_self, _options);
    }, ["self", "options"]),
  ], [
    ["Response"],
    ["self"],
    "eyA6c2VsZiB8CgkJUmVzcG9uc2UoCgkJCXNlbGYsCgkJCSgKCQkJCXN0YXR1czogMjAwLAoJCQkJc3RhdHVzVGV4dDogJycsCgkJCQloZWFkZXJzOiBSZWNvcmQoKQoJCQkpCgkJKQoJfQ==",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _Response_2(
        _self,
        _Record_1([["status", 200n], ["statusText", ""], [
          "headers",
          _Record_0(),
        ]]),
      );
    }, ["self"]),
  ]],
);
