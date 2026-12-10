_declareType_6("MethodInformation", true, "Method", ["@Object"], [], null);
_declareMethodList_3(["MethodInformation"], "Method", [[
  ["arity"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuaW50ZWdlcigKCQkJX3NlbGYuYXJpdHkKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.integer(
      _self.arity,
    );
  }, ["self"]),
], [
  ["name"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQlfc2VsZi5uYW1lCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.string(
      _self.name,
    );
  }, ["self"]),
], [
  ["origin"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYub3JpZ2luOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.origin;
  }, ["self"]),
], [
  ["packageName"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQlfc2VsZi5wYWNrYWdlTmFtZQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.string(
      _self.packageName,
    );
  }, ["self"]),
], [
  ["parameterNames"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nTGlzdCgKCQkJX3NlbGYucGFyYW1ldGVyTmFtZXMKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.stringList(
      _self.parameterNames,
    );
  }, ["self"]),
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWyduYW1lJywgJ3BhY2thZ2VOYW1lJywgJ3BhcmFtZXRlck5hbWVzJywgJ3NvdXJjZUNvZGUnLCAnb3JpZ2luJ10KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return ["name", "packageName", "parameterNames", "sourceCode", "origin"];
  }, ["self"]),
], [
  ["sourceCode"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQlfc2VsZi5zb3VyY2VDb2RlCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.string(
      _self.sourceCode,
    );
  }, ["self"]),
]]);
_declareType_6("Method", true, "Method", ["@Object", "@Equal"], [], null);
_declareMethodList_3(["Method"], "Method", [[
  ["arity"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbmZvcm1hdGlvbi5hcml0eQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arity_1(_information_1(_self));
  }, ["self"]),
], [
  ["compiledFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wucHJvY2VkdXJlKAoJCQlfc2VsZi5jb21waWxlZEZ1bmN0aW9uCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.procedure(
      _self.compiledFunction,
    );
  }, ["self"]),
], [
  ["definition"],
  ["self"],
  "eyA6c2VsZiB8CgkJJwknICsrIHNlbGYubmFtZSArKyAnICcgKysgc2VsZi5zb3VyY2VDb2RlCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSignPlusSign_2(
      _plusSignPlusSign_2(_plusSignPlusSign_2("	", _name_1(_self)), " "),
      _sourceCode_1(_self),
    );
  }, ["self"]),
], [
  ["definitionMutateInPlace"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc3lzdGVtLmV2YWx1YXRlKAoJCQlbCgkJCQknKycsCgkJCQlzZWxmLm9yaWdpbi5uYW1lLAoJCQkJJ3sgJywKCQkJCWFTdHJpbmcsCgkJCQknIH0nCgkJCV0uc3RyaW5nQ2F0ZW5hdGUKCQkpCgl9",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _evaluate_2(
      _system,
      _stringCatenate_1(["+", _name_1(_origin_1(_self)), "{ ", _aString, " }"]),
    );
  }, ["self", "aString"]),
], [
  ["information"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaW5mb3JtYXRpb247CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.information;
  }, ["self"]),
], [
  ["isEqual", "equalsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWlzSWRlbnRpY2FsKHNlbGYsIGFuT2JqZWN0KQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _isIdentical_2(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["name"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbmZvcm1hdGlvbi5uYW1lCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _name_1(_information_1(_self));
  }, ["self"]),
], [
  ["operatorTokenOrQualifiedName"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuYXJpdHkgPSAyTCkuaWYgewoJCQlzZWxmLm5hbWUuc3BsT3BlcmF0b3JOYW1lVG9rZW4uaWZOaWwgewoJCQkJc2VsZi5xdWFsaWZpZWROYW1lCgkJCX0KCQl9IHsKCQkJc2VsZi5xdWFsaWZpZWROYW1lCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_arity_1(_self), 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _ifNil_2(
          _splOperatorNameToken_1(_name_1(_self)),
          sl.annotateFunction(function () {
            /* Statements */
            return _qualifiedName_1(_self);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _qualifiedName_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["origin"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbmZvcm1hdGlvbi5vcmlnaW4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _origin_1(_information_1(_self));
  }, ["self"]),
], [
  ["packageName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbmZvcm1hdGlvbi5wYWNrYWdlTmFtZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _packageName_1(_information_1(_self));
  }, ["self"]),
], [
  ["provenance"],
  ["self"],
  "eyA6c2VsZiB8CgkJJyU6JScuZm9ybWF0KAoJCQlbCgkJCQlzZWxmLnBhY2thZ2VOYW1lLAoJCQkJc2VsZi5vcmlnaW4ubmFtZQoJCQldCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("%:%", [_packageName_1(_self), _name_1(_origin_1(_self))]);
  }, ["self"]),
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydjb21waWxlZEZ1bmN0aW9uJywgJ2luZm9ybWF0aW9uJ10KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return ["compiledFunction", "information"];
  }, ["self"]),
], [
  ["qualifiedName"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLm5hbWUsCgkJCScvJywKCQkJc2VsZi5hcml0eQoJCV0uc3RyaW5nSm9pbgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stringJoin_1([_name_1(_self), "/", _arity_1(_self)]);
  }, ["self"]),
], [
  ["signature"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLm9yaWdpbi5uYW1lLAoJCQknPj4nLAoJCQlzZWxmLnF1YWxpZmllZE5hbWUKCQldLnN0cmluZ0NhdGVuYXRlCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stringCatenate_1([
      _name_1(_origin_1(_self)),
      ">>",
      _qualifiedName_1(_self),
    ]);
  }, ["self"]),
], [
  ["sourceCode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbmZvcm1hdGlvbi5zb3VyY2VDb2RlCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sourceCode_1(_information_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "Method", [[
  ["asMethodName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1NwbE9wZXJhdG9yVG9rZW4uaWYgewoJCQlzZWxmLnNwbE9wZXJhdG9yVG9rZW5OYW1lCgkJfSB7CgkJCXNlbGYKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isSplOperatorToken_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _splOperatorTokenName_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
    );
  }, ["self"]),
], [
  ["parseMethodSignature"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHBhcnRzID0gc2VsZi5zcGxpdE9uKCc+PicpOwoJCShwYXJ0cy5zaXplID0gMkwpLmlmIHsKCQkJcGFydHMKCQl9IHsKCQkJc2VsZi5lcnJvcigncGFyc2VNZXRob2RTaWduYXR1cmUnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _parts = _splitOn_2(_self, ">>");
    return _if_3(
      _equalsSign_2(_size_1(_parts), 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _parts;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "parseMethodSignature");
      }, []),
    );
  }, ["self"]),
], [
  ["parseQualifiedMethodName"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHBhcnRzID0gc2VsZi5zcGxpdE9uKCcvJyk7CgkJKHBhcnRzLnNpemUgPSAyTCkuaWYgewoJCQlbCgkJCQlwYXJ0c1sxTF0sCgkJCQlwYXJ0c1syTF0ucGFyc2VEZWNpbWFsSW50ZWdlcgoJCQldCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ3BhcnNlUXVhbGlmaWVkTWV0aG9kTmFtZScpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _parts = _splitOn_2(_self, "/");
    return _if_3(
      _equalsSign_2(_size_1(_parts), 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return [_at_2(_parts, 1n), _parseDecimalInteger_1(_at_2(_parts, 2n))];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "parseQualifiedMethodName");
      }, []),
    );
  }, ["self"]),
]]);
