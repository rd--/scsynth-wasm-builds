_declareType_6(
  "Quantity",
  false,
  "Quantity",
  [
    "@Object",
    "@Copy",
    "@Store",
    "@Equal",
    "@Compare",
    "@Frequency",
    "@Length",
    "@Mass",
    "@PlaneAngle",
    "@Time",
  ],
  ["magnitude", "unit"],
  "@Number",
);
_declareMethodList_3(["Quantity"], "Quantity", [[
  ["Frequency"],
  ["self"],
  "eyA6c2VsZiB8CgkJRnJlcXVlbmN5KHNlbGYuaW5IZXJ0eikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Frequency_1(_inHertz_1(_self));
  }, ["self"]),
], [
  ["Time"],
  ["self"],
  "eyA6c2VsZiB8CgkJVGltZShzZWxmLmluU2Vjb25kcykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Time_1(_inSeconds_1(_self));
  }, ["self"]),
], [
  ["divide", "solidus"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYgKiBhbk9iamVjdC5yZWNpcHJvY2FsCgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _asterisk_2(_self, _reciprocal_1(_anObject));
  }, ["self", "anObject"]),
], [
  ["inHertz", "quantityInHertz"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bml0LmNhc2VPZigKCQkJWwoJCQkJJ3NlY29uZCcgLT4geyAxLjAgLyBzZWxmLm1hZ25pdHVkZSB9LAoJCQkJJ2hlcnR6JyAtPiB7IHNlbGYubWFnbml0dWRlIH0KCQkJXQoJCSkgewoJCQlzZWxmLmVycm9yKCdub3QgdGltZSBvciBmcmVxdWVuY3knKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _caseOf_3(
      _unit_1(_self),
      [
        _hyphenMinusGreaterThanSign_2(
          "second",
          sl.annotateFunction(function () {
            /* Statements */
            return _solidus_2(1.0, _magnitude_1(_self));
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "hertz",
          sl.annotateFunction(function () {
            /* Statements */
            return _magnitude_1(_self);
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "not time or frequency");
      }, []),
    );
  }, ["self"]),
], [
  ["inKilograms"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYudW5pdCA9ICdraWxvZ3JhbScpLmlmIHsKCQkJc2VsZi5tYWduaXR1ZGUKCQl9IHsKCQkJc2VsZi5lcnJvcignaW5LaWxvZ3JhbXM6IG5vdCBtYXNzJykKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_unit_1(_self), "kilogram"),
      sl.annotateFunction(function () {
        /* Statements */
        return _magnitude_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "inKilograms: not mass");
      }, []),
    );
  }, ["self"]),
], [
  ["inMetres", "quantityInMetres"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYudW5pdCA9ICdtZXRyZScpLmlmIHsKCQkJc2VsZi5tYWduaXR1ZGUKCQl9IHsKCQkJc2VsZi5lcnJvcignaW5NZXRyZXM6IG5vdCBsZW5ndGgnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_unit_1(_self), "metre"),
      sl.annotateFunction(function () {
        /* Statements */
        return _magnitude_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "inMetres: not length");
      }, []),
    );
  }, ["self"]),
], [
  ["inRadians", "quantityInRadians"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYudW5pdCA9ICdyYWRpYW5zJykuaWYgewoJCQlzZWxmLm1hZ25pdHVkZQoJCX0gewoJCQlzZWxmLmVycm9yKCdpblJhZGlhbnM6IG5vdCBwbGFuZSBhbmdsZScpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_unit_1(_self), "radians"),
      sl.annotateFunction(function () {
        /* Statements */
        return _magnitude_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "inRadians: not plane angle");
      }, []),
    );
  }, ["self"]),
], [
  ["inSeconds", "quantityInSeconds"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bml0LmNhc2VPZigKCQkJWwoJCQkJJ3NlY29uZCcgLT4geyBzZWxmLm1hZ25pdHVkZSB9LAoJCQkJJ2hlcnR6JyAtPiB7IDEuMCAvIHNlbGYubWFnbml0dWRlIH0KCQkJXQoJCSkgewoJCQlzZWxmLmVycm9yKCdub3QgdGltZSBvciBmcmVxdWVuY3knKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _caseOf_3(
      _unit_1(_self),
      [
        _hyphenMinusGreaterThanSign_2(
          "second",
          sl.annotateFunction(function () {
            /* Statements */
            return _magnitude_1(_self);
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "hertz",
          sl.annotateFunction(function () {
            /* Statements */
            return _solidus_2(1.0, _magnitude_1(_self));
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "not time or frequency");
      }, []),
    );
  }, ["self"]),
], [
  ["isAngle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bml0ID0gJ3JhZGlhbnMnCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_unit_1(_self), "radians");
  }, ["self"]),
], [
  ["isCommensurate"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmlzUXVhbnRpdHkgJiB7CgkJCXNlbGYudW5pdCA9IGFuT2JqZWN0LnVuaXQKCQl9Cgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _ampersand_2(
      _isQuantity_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_unit_1(_self), _unit_1(_anObject));
      }, []),
    );
  }, ["self", "anObject"]),
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc1F1YW50aXR5ICYgewoJCQlzZWxmLnVuaXQgPSBhbk9iamVjdC51bml0ICYgewoJCQkJYUZ1bmN0aW9uKHNlbGYubWFnbml0dWRlLCBhbk9iamVjdC5tYWduaXR1ZGUpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    ); /* Statements */
    return _ampersand_2(
      _isQuantity_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _equalsSign_2(_unit_1(_self), _unit_1(_anObject)),
          sl.annotateFunction(function () {
            /* Statements */
            return _aFunction_2(_magnitude_1(_self), _magnitude_1(_anObject));
          }, []),
        );
      }, []),
    );
  }, ["self", "anObject", "aFunction/2"]),
], [
  ["isFrequency"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bml0ID0gJ2hlcnR6JwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_unit_1(_self), "hertz");
  }, ["self"]),
], [
  ["isLength"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bml0ID0gJ21ldHJlJwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_unit_1(_self), "metre");
  }, ["self"]),
], [
  ["isLess", "lessThanSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaXNDb21tZW5zdXJhdGUoYW5PYmplY3QpLmlmIHsKCQkJaXNMZXNzT24oc2VsZiwgYW5PYmplY3QsIG1hZ25pdHVkZS8xKQoJCX0gewoJCQlzZWxmLmVycm9yKCdsZXNzOiBpbnZhbGlkIG9wZXJhbmQnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _if_3(
      _isCommensurate_2(_self, _anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _isLessOn_3(_self, _anObject, _magnitude_1);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "less: invalid operand");
      }, []),
    );
  }, ["self", "anObject"]),
], [
  ["isMass"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bml0ID0gJ2tpbG9ncmFtJwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_unit_1(_self), "kilogram");
  }, ["self"]),
], [
  ["isPlaneAngle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bml0ID0gJ3JhZGlhbnMnCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_unit_1(_self), "radians");
  }, ["self"]),
], [
  ["isTime"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bml0ID0gJ3NlY29uZCcKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_unit_1(_self), "second");
  }, ["self"]),
], [
  ["negate", "hyphenMinus"],
  ["self"],
  "eyA6c2VsZiB8CgkJUXVhbnRpdHkoc2VsZi5tYWduaXR1ZGUubmVnYXRlLCBzZWxmLnVuaXQpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Quantity_2(_negate_1(_magnitude_1(_self)), _unit_1(_self));
  }, ["self"]),
], [
  ["plus", "plusSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaXNDb21tZW5zdXJhdGUoYW5PYmplY3QpLmlmIHsKCQkJUXVhbnRpdHkoCgkJCQlzZWxmLm1hZ25pdHVkZSArIGFuT2JqZWN0Lm1hZ25pdHVkZSwKCQkJCXNlbGYudW5pdAoJCQkpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJys6IGludmFsaWQgb3BlcmFuZCcpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _if_3(
      _isCommensurate_2(_self, _anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _Quantity_2(
          _plusSign_2(_magnitude_1(_self), _magnitude_1(_anObject)),
          _unit_1(_self),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "+: invalid operand");
      }, []),
    );
  }, ["self", "anObject"]),
], [
  ["subtract", "hyphenMinus"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYgKyBhbk9iamVjdC5uZWdhdGUKCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _plusSign_2(_self, _negate_1(_anObject));
  }, ["self", "anObject"]),
], [
  ["times", "asterisk"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmlzTnVtYmVyLmlmIHsKCQkJUXVhbnRpdHkoCgkJCQlzZWxmLm1hZ25pdHVkZSAqIGFuT2JqZWN0LAoJCQkJc2VsZi51bml0CgkJCSkKCQl9IHsKCQkJc2VsZi5lcnJvcignKjogaW52YWxpZCBvcGVyYW5kJykKCQl9Cgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _if_3(
      _isNumber_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _Quantity_2(
          _asterisk_2(_magnitude_1(_self), _anObject),
          _unit_1(_self),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "*: invalid operand");
      }, []),
    );
  }, ["self", "anObject"]),
]]);
_declareMethodList_3(["@Number"], "Quantity", [[
  ["Quantity"],
  ["magnitude", "unit"],
  "eyA6bWFnbml0dWRlIDp1bml0IHwKCQl1bmNoZWNrZWRRdWFudGl0eShtYWduaXR1ZGUsIHVuaXQpCgl9",
  sl.annotateFunction(function (_magnitude, _unit) {
    /* Statements */
    return _uncheckedQuantity_2(_magnitude, _unit);
  }, ["magnitude", "unit"]),
], [
  ["hertz"],
  ["self"],
  "eyA6c2VsZiB8CgkJUXVhbnRpdHkoc2VsZiwgJ2hlcnR6JykgLyogSHogKi8KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Quantity_2(_self, "hertz");
  }, ["self"]),
], [
  ["kilograms"],
  ["self"],
  "eyA6c2VsZiB8CgkJUXVhbnRpdHkoc2VsZiwgJ2tpbG9ncmFtJykgLyoga2cgKi8KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Quantity_2(_self, "kilogram");
  }, ["self"]),
], [
  ["metres"],
  ["self"],
  "eyA6c2VsZiB8CgkJUXVhbnRpdHkoc2VsZiwgJ21ldHJlJykgLyogbSAqLwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Quantity_2(_self, "metre");
  }, ["self"]),
], [
  ["radians"],
  ["self"],
  "eyA6c2VsZiB8CgkJUXVhbnRpdHkoc2VsZiwgJ3JhZGlhbnMnKSAvKiByYWQgKi8KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Quantity_2(_self, "radians");
  }, ["self"]),
], [
  ["seconds"],
  ["self"],
  "eyA6c2VsZiB8CgkJUXVhbnRpdHkoc2VsZiwgJ3NlY29uZCcpIC8qIHMgKi8KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Quantity_2(_self, "second");
  }, ["self"]),
]]);
_declareMethodList_3(["@Collection"], "Quantity", [[
  ["magnitude"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KG1hZ25pdHVkZS8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _magnitude_1);
  }, ["self"]),
], [
  ["unit"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHVuaXQvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _unit_1);
  }, ["self"]),
]]);
