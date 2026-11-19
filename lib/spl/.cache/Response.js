sl.addType(
  true,
  "Response",
  "Response",
  ["@Object"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Response",
);

sl.addMethodToExistingType(
  "Response",
  "Response",
  "arrayBuffer",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.arrayBuffer();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.arrayBuffer();\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Response",
  "Response",
  "asMimeType",
  ["self", "mimeType", "onError"],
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
  "{ :self :mimeType :onError |\n\t\tmimeType.caseOf([\n\t\t\t'application/json' -> {\n\t\t\t\tself.json\n\t\t\t},\n\t\t\t'application/octet-stream' -> {\n\t\t\t\tself.byteArray\n\t\t\t},\n\t\t\t'text/plain' -> {\n\t\t\t\tself.text\n\t\t\t}\n\t\t]) {\n\t\t\tonError.cull(\n\t\t\t\tError('Response>>asMimeType: unknown mimeType: ' ++ mimeType)\n\t\t\t)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Response",
  "Response",
  "asMimeType",
  ["self", "mimeType"],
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
  "{ :self :mimeType |\n\t\tself.asMimeType(mimeType) { :err |\n\t\t\tself.error(err)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Response",
  "Response",
  "binaryLargeObject",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.blob();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.blob();\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Response",
  "Response",
  "body",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.body;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.body;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Response",
  "Response",
  "bodyUsed",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.bodyUsed;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.bodyUsed;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Response",
  "Response",
  "byteArray",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.arrayBuffer().then(function (b) {
      return new Uint8Array(b);
    });
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.arrayBuffer().then(function(b) {\n\t\t\treturn new Uint8Array(b);\n\t\t});\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Response",
  "Response",
  "clone",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.clone();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.clone();\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Response",
  "Response",
  "headers",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.headers;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.headers;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Response",
  "Response",
  "json",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.json();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.json();\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Response",
  "Response",
  "ok",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.ok;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.ok;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Response",
  "Response",
  "pseudoSlotNameList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return ["ok"];
  }, ["self"]),
  "{ :self |\n\t\t['ok']\n\t}",
);

sl.addMethodToExistingType(
  "Response",
  "Response",
  "status",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.status;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.status;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Response",
  "Response",
  "statusText",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.statusText;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.statusText;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Response",
  "Response",
  "text",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.text();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.text();\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Response",
  "Response",
  "type",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.type;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.type;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Response",
  "Response",
  "url",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.url;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.url;\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ArrayBuffer",
  "Response",
  "Response",
  ["self", "options"],
  sl.annotateFunction(function (_self, _options) {
    /* Primitive */
    return new Response(_self, _options);
  }, ["self", "options"]),
  "{ :self :options |\n\t\t<primitive:\n\t\treturn new Response(_self, _options);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "BinaryLargeObject",
  "Response",
  "Response",
  ["self", "options"],
  sl.annotateFunction(function (_self, _options) {
    /* Primitive */
    return new Response(_self, _options);
  }, ["self", "options"]),
  "{ :self :options |\n\t\t<primitive:\n\t\treturn new Response(_self, _options);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "Response",
  "Response",
  ["self", "options"],
  sl.annotateFunction(function (_self, _options) {
    /* Primitive */
    return new Response(_self, _options);
  }, ["self", "options"]),
  "{ :self :options |\n\t\t<primitive:\n\t\treturn new Response(_self, _options);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "Response",
  "Response",
  ["self", "options"],
  sl.annotateFunction(function (_self, _options) {
    /* Primitive */
    return new Response(_self, _options);
  }, ["self", "options"]),
  "{ :self :options |\n\t\t<primitive:\n\t\treturn new Response(_self, _options);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "Response",
  "Response",
  ["self", "options"],
  sl.annotateFunction(function (_self, _options) {
    /* Primitive */
    return new Response(_self, _options);
  }, ["self", "options"]),
  "{ :self :options |\n\t\t<primitive:\n\t\treturn new Response(_self, _options);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Response",
  "Response",
  ["self", "options"],
  sl.annotateFunction(function (_self, _options) {
    /* Primitive */
    return new Response(_self, _options);
  }, ["self", "options"]),
  "{ :self :options |\n\t\t<primitive:\n\t\treturn new Response(_self, _options);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ArrayBuffer",
  "Response",
  "Response",
  ["self"],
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
  "{ :self |\n\t\tResponse(\n\t\t\tself,\n\t\t\t(\n\t\t\t\tstatus: 200,\n\t\t\t\tstatusText: '',\n\t\t\t\theaders: Record()\n\t\t\t)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "BinaryLargeObject",
  "Response",
  "Response",
  ["self"],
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
  "{ :self |\n\t\tResponse(\n\t\t\tself,\n\t\t\t(\n\t\t\t\tstatus: 200,\n\t\t\t\tstatusText: '',\n\t\t\t\theaders: Record()\n\t\t\t)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "Response",
  "Response",
  ["self"],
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
  "{ :self |\n\t\tResponse(\n\t\t\tself,\n\t\t\t(\n\t\t\t\tstatus: 200,\n\t\t\t\tstatusText: '',\n\t\t\t\theaders: Record()\n\t\t\t)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "Response",
  "Response",
  ["self"],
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
  "{ :self |\n\t\tResponse(\n\t\t\tself,\n\t\t\t(\n\t\t\t\tstatus: 200,\n\t\t\t\tstatusText: '',\n\t\t\t\theaders: Record()\n\t\t\t)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float64Array",
  "Response",
  "Response",
  ["self"],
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
  "{ :self |\n\t\tResponse(\n\t\t\tself,\n\t\t\t(\n\t\t\t\tstatus: 200,\n\t\t\t\tstatusText: '',\n\t\t\t\theaders: Record()\n\t\t\t)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Response",
  "Response",
  ["self"],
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
  "{ :self |\n\t\tResponse(\n\t\t\tself,\n\t\t\t(\n\t\t\t\tstatus: 200,\n\t\t\t\tstatusText: '',\n\t\t\t\theaders: Record()\n\t\t\t)\n\t\t)\n\t}",
);
