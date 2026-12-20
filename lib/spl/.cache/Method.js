_declareType_6("MethodInformation", true, "Method", ["@Object"], [], null);
_declareMethodList_3(["MethodInformation"], "Method", [[
  ["arity"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKE1ldGhvZEluZm9ybWF0aW9uKSAtPiBJbnRlZ2VyICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEuYXJpdHk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.arity;
  },
], [
  ["name"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKE1ldGhvZEluZm9ybWF0aW9uKSAtPiBTdHJpbmcgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS5uYW1lOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.name;
  },
], [
  ["origin"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKE1ldGhvZEluZm9ybWF0aW9uKSAtPiBUcmFpdHxUeXBlICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEub3JpZ2luOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.origin;
  },
], [
  ["packageName"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKE1ldGhvZEluZm9ybWF0aW9uKSAtPiBTdHJpbmcgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS5wYWNrYWdlTmFtZTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1.packageName;
  },
], [
  ["parameterNames"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKE1ldGhvZEluZm9ybWF0aW9uKSAtPiBTdHJpbmdbXSAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHAxLnBhcmFtZXRlck5hbWVMaXN0OwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.parameterNameList;
  },
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWyduYW1lJywgJ3BhY2thZ2VOYW1lJywgJ3BhcmFtZXRlck5hbWVzJywgJ3NvdXJjZUNvZGUnLCAnb3JpZ2luJ10KCX0=",
  function (_self) {
    return ["name", "packageName", "parameterNames", "sourceCode", "origin"];
  },
], [
  ["sourceCode"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKE1ldGhvZEluZm9ybWF0aW9uKSAtPiBTdHJpbmcgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS5zb3VyY2VDb2RlOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.sourceCode;
  },
]]);
_declareType_6("Method", true, "Method", ["@Object", "@Equal"], [], null);
_declareMethodList_3(["Method"], "Method", [[
  ["arity"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbmZvcm1hdGlvbi5hcml0eQoJfQ==",
  function (_self) {
    return _arity_1(_information_1(_self));
  },
], [
  ["compiledFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKE1ldGhvZEluZm9ybWF0aW9uKSAtPiBGdW5jdGlvbiAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHAxLmNvbXBpbGVkRnVuY3Rpb247CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.compiledFunction;
  },
], [
  ["definition"],
  ["self"],
  "eyA6c2VsZiB8CgkJJwknICsrIHNlbGYubmFtZSArKyAnICcgKysgc2VsZi5zb3VyY2VDb2RlCgl9",
  function (_self) {
    return _plusSignPlusSign_2(
      _plusSignPlusSign_2(_plusSignPlusSign_2("	", _name_1(_self)), " "),
      _sourceCode_1(_self),
    );
  },
], [
  ["definitionMutateInPlace"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc3lzdGVtLmV2YWx1YXRlKAoJCQlbCgkJCQknKycsCgkJCQlzZWxmLm9yaWdpbi5uYW1lLAoJCQkJJ3sgJywKCQkJCWFTdHJpbmcsCgkJCQknIH0nCgkJCV0uc3RyaW5nQ2F0ZW5hdGUKCQkpCgl9",
  function (_self, _aString) {
    return _evaluate_2(
      _system,
      _stringCatenate_1(["+", _name_1(_origin_1(_self)), "{ ", _aString, " }"]),
    );
  },
], [
  ["information"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKE1ldGhvZCkgLT4gTWV0aG9kSW5mb3JtYXRpb24gKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS5pbmZvcm1hdGlvbjsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1.information;
  },
], [
  ["isEqual", "equalsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWlzSWRlbnRpY2FsKHNlbGYsIGFuT2JqZWN0KQoJfQ==",
  function (_self, _anObject) {
    return _isIdentical_2(_self, _anObject);
  },
], [
  ["name"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbmZvcm1hdGlvbi5uYW1lCgl9",
  function (_self) {
    return _name_1(_information_1(_self));
  },
], [
  ["operatorTokenOrQualifiedName"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuYXJpdHkgPSAyTCkuaWYgewoJCQlzZWxmLm5hbWUuc3BsT3BlcmF0b3JOYW1lVG9rZW4uaWZOaWwgewoJCQkJc2VsZi5xdWFsaWZpZWROYW1lCgkJCX0KCQl9IHsKCQkJc2VsZi5xdWFsaWZpZWROYW1lCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_equalsSign_2(_arity_1(_self), 2n), function () {
      return _ifNil_2(_splOperatorNameToken_1(_name_1(_self)), function () {
        return _qualifiedName_1(_self);
      });
    }, function () {
      return _qualifiedName_1(_self);
    });
  },
], [
  ["origin"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbmZvcm1hdGlvbi5vcmlnaW4KCX0=",
  function (_self) {
    return _origin_1(_information_1(_self));
  },
], [
  ["packageName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbmZvcm1hdGlvbi5wYWNrYWdlTmFtZQoJfQ==",
  function (_self) {
    return _packageName_1(_information_1(_self));
  },
], [
  ["provenance"],
  ["self"],
  "eyA6c2VsZiB8CgkJJyU6JScuZm9ybWF0KAoJCQlbCgkJCQlzZWxmLnBhY2thZ2VOYW1lLAoJCQkJc2VsZi5vcmlnaW4ubmFtZQoJCQldCgkJKQoJfQ==",
  function (_self) {
    return _format_2("%:%", [_packageName_1(_self), _name_1(_origin_1(_self))]);
  },
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydjb21waWxlZEZ1bmN0aW9uJywgJ2luZm9ybWF0aW9uJ10KCX0=",
  function (_self) {
    return ["compiledFunction", "information"];
  },
], [
  ["qualifiedName"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLm5hbWUsCgkJCScvJywKCQkJc2VsZi5hcml0eQoJCV0uc3RyaW5nSm9pbgoJfQ==",
  function (_self) {
    return _stringJoin_1([_name_1(_self), "/", _arity_1(_self)]);
  },
], [
  ["signature"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLm9yaWdpbi5uYW1lLAoJCQknPj4nLAoJCQlzZWxmLnF1YWxpZmllZE5hbWUKCQldLnN0cmluZ0NhdGVuYXRlCgl9",
  function (_self) {
    return _stringCatenate_1([
      _name_1(_origin_1(_self)),
      ">>",
      _qualifiedName_1(_self),
    ]);
  },
], [
  ["sourceCode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbmZvcm1hdGlvbi5zb3VyY2VDb2RlCgl9",
  function (_self) {
    return _sourceCode_1(_information_1(_self));
  },
]]);
_declareMethodList_3(["String"], "Method", [[
  ["parseMethodSignature"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHBhcnRzID0gc2VsZi5zcGxpdE9uKCc+PicpOwoJCShwYXJ0cy5zaXplID0gMkwpLmlmIHsKCQkJcGFydHMKCQl9IHsKCQkJc2VsZi5lcnJvcigncGFyc2VNZXRob2RTaWduYXR1cmUnKQoJCX0KCX0=",
  function (_self) {
    let _parts = _splitOn_2(_self, ">>");
    return _if_3(_equalsSign_2(_size_1(_parts), 2n), function () {
      return _parts;
    }, function () {
      return _error_2(_self, "parseMethodSignature");
    });
  },
], [
  ["parseQualifiedMethodName"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHBhcnRzID0gc2VsZi5zcGxpdE9uKCcvJyk7CgkJKHBhcnRzLnNpemUgPSAyTCkuaWYgewoJCQlbCgkJCQlwYXJ0c1sxTF0sCgkJCQlwYXJ0c1syTF0ucGFyc2VEZWNpbWFsSW50ZWdlcgoJCQldCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ3BhcnNlUXVhbGlmaWVkTWV0aG9kTmFtZScpCgkJfQoJfQ==",
  function (_self) {
    let _parts = _splitOn_2(_self, "/");
    return _if_3(_equalsSign_2(_size_1(_parts), 2n), function () {
      return [_at_2(_parts, 1n), _parseDecimalInteger_1(_at_2(_parts, 2n))];
    }, function () {
      return _error_2(_self, "parseQualifiedMethodName");
    });
  },
], [
  ["resolveMethodName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1NwbE9wZXJhdG9yVG9rZW4uaWYgewoJCQlzZWxmLnNwbE9wZXJhdG9yVG9rZW5OYW1lCgkJfSB7CgkJCXNlbGYKCQl9Cgl9",
  function (_self) {
    return _if_3(_isSplOperatorToken_1(_self), function () {
      return _splOperatorTokenName_1(_self);
    }, function () {
      return _self;
    });
  },
]]);
