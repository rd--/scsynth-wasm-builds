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
  function (_self) {
    return _Frequency_1(_inHertz_1(_self));
  },
], [
  ["Time"],
  ["self"],
  "eyA6c2VsZiB8CgkJVGltZShzZWxmLmluU2Vjb25kcykKCX0=",
  function (_self) {
    return _Time_1(_inSeconds_1(_self));
  },
], [
  ["divide", "solidus"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYgKiBhbk9iamVjdC5yZWNpcHJvY2FsCgl9",
  function (_self, _anObject) {
    return _asterisk_2(_self, _reciprocal_1(_anObject));
  },
], [
  ["inHertz", "quantityInHertz"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bml0LmNhc2VPZigKCQkJWwoJCQkJJ3NlY29uZCcgLT4geyAxLjAgLyBzZWxmLm1hZ25pdHVkZSB9LAoJCQkJJ2hlcnR6JyAtPiB7IHNlbGYubWFnbml0dWRlIH0KCQkJXQoJCSkgewoJCQlzZWxmLmVycm9yKCdub3QgdGltZSBvciBmcmVxdWVuY3knKQoJCX0KCX0=",
  function (_self) {
    return _caseOf_3(_unit_1(_self), [
      _hyphenMinusGreaterThanSign_2("second", function () {
        return _solidus_2(1.0, _magnitude_1(_self));
      }),
      _hyphenMinusGreaterThanSign_2("hertz", function () {
        return _magnitude_1(_self);
      }),
    ], function () {
      return _error_2(_self, "not time or frequency");
    });
  },
], [
  ["inKilograms"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYudW5pdCA9ICdraWxvZ3JhbScpLmlmIHsKCQkJc2VsZi5tYWduaXR1ZGUKCQl9IHsKCQkJc2VsZi5lcnJvcignaW5LaWxvZ3JhbXM6IG5vdCBtYXNzJykKCQl9Cgl9",
  function (_self) {
    return _if_3(_equalsSign_2(_unit_1(_self), "kilogram"), function () {
      return _magnitude_1(_self);
    }, function () {
      return _error_2(_self, "inKilograms: not mass");
    });
  },
], [
  ["inMetres", "quantityInMetres"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYudW5pdCA9ICdtZXRyZScpLmlmIHsKCQkJc2VsZi5tYWduaXR1ZGUKCQl9IHsKCQkJc2VsZi5lcnJvcignaW5NZXRyZXM6IG5vdCBsZW5ndGgnKQoJCX0KCX0=",
  function (_self) {
    return _if_3(_equalsSign_2(_unit_1(_self), "metre"), function () {
      return _magnitude_1(_self);
    }, function () {
      return _error_2(_self, "inMetres: not length");
    });
  },
], [
  ["inRadians", "quantityInRadians"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYudW5pdCA9ICdyYWRpYW5zJykuaWYgewoJCQlzZWxmLm1hZ25pdHVkZQoJCX0gewoJCQlzZWxmLmVycm9yKCdpblJhZGlhbnM6IG5vdCBwbGFuZSBhbmdsZScpCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_equalsSign_2(_unit_1(_self), "radians"), function () {
      return _magnitude_1(_self);
    }, function () {
      return _error_2(_self, "inRadians: not plane angle");
    });
  },
], [
  ["inSeconds", "quantityInSeconds"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bml0LmNhc2VPZigKCQkJWwoJCQkJJ3NlY29uZCcgLT4geyBzZWxmLm1hZ25pdHVkZSB9LAoJCQkJJ2hlcnR6JyAtPiB7IDEuMCAvIHNlbGYubWFnbml0dWRlIH0KCQkJXQoJCSkgewoJCQlzZWxmLmVycm9yKCdub3QgdGltZSBvciBmcmVxdWVuY3knKQoJCX0KCX0=",
  function (_self) {
    return _caseOf_3(_unit_1(_self), [
      _hyphenMinusGreaterThanSign_2("second", function () {
        return _magnitude_1(_self);
      }),
      _hyphenMinusGreaterThanSign_2("hertz", function () {
        return _solidus_2(1.0, _magnitude_1(_self));
      }),
    ], function () {
      return _error_2(_self, "not time or frequency");
    });
  },
], [
  ["isAngle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bml0ID0gJ3JhZGlhbnMnCgl9",
  function (_self) {
    return _equalsSign_2(_unit_1(_self), "radians");
  },
], [
  ["isCommensurate"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmlzUXVhbnRpdHkgJiB7CgkJCXNlbGYudW5pdCA9IGFuT2JqZWN0LnVuaXQKCQl9Cgl9",
  function (_self, _anObject) {
    return _ampersand_2(_isQuantity_1(_anObject), function () {
      return _equalsSign_2(_unit_1(_self), _unit_1(_anObject));
    });
  },
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc1F1YW50aXR5ICYgewoJCQlzZWxmLnVuaXQgPSBhbk9iamVjdC51bml0ICYgewoJCQkJYUZ1bmN0aW9uKHNlbGYubWFnbml0dWRlLCBhbk9iamVjdC5tYWduaXR1ZGUpCgkJCX0KCQl9Cgl9",
  function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    );

    return _ampersand_2(_isQuantity_1(_anObject), function () {
      return _ampersand_2(
        _equalsSign_2(_unit_1(_self), _unit_1(_anObject)),
        function () {
          return _aFunction_2(_magnitude_1(_self), _magnitude_1(_anObject));
        },
      );
    });
  },
], [
  ["isFrequency"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bml0ID0gJ2hlcnR6JwoJfQ==",
  function (_self) {
    return _equalsSign_2(_unit_1(_self), "hertz");
  },
], [
  ["isLength"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bml0ID0gJ21ldHJlJwoJfQ==",
  function (_self) {
    return _equalsSign_2(_unit_1(_self), "metre");
  },
], [
  ["isLess", "lessThanSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaXNDb21tZW5zdXJhdGUoYW5PYmplY3QpLmlmIHsKCQkJaXNMZXNzT24oc2VsZiwgYW5PYmplY3QsIG1hZ25pdHVkZS8xKQoJCX0gewoJCQlzZWxmLmVycm9yKCdsZXNzOiBpbnZhbGlkIG9wZXJhbmQnKQoJCX0KCX0=",
  function (_self, _anObject) {
    return _if_3(_isCommensurate_2(_self, _anObject), function () {
      return _isLessOn_3(_self, _anObject, _magnitude_1);
    }, function () {
      return _error_2(_self, "less: invalid operand");
    });
  },
], [
  ["isMass"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bml0ID0gJ2tpbG9ncmFtJwoJfQ==",
  function (_self) {
    return _equalsSign_2(_unit_1(_self), "kilogram");
  },
], [
  ["isPlaneAngle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bml0ID0gJ3JhZGlhbnMnCgl9",
  function (_self) {
    return _equalsSign_2(_unit_1(_self), "radians");
  },
], [
  ["isTime"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bml0ID0gJ3NlY29uZCcKCX0=",
  function (_self) {
    return _equalsSign_2(_unit_1(_self), "second");
  },
], [
  ["negate", "hyphenMinus"],
  ["self"],
  "eyA6c2VsZiB8CgkJUXVhbnRpdHkoc2VsZi5tYWduaXR1ZGUubmVnYXRlLCBzZWxmLnVuaXQpCgl9",
  function (_self) {
    return _Quantity_2(_negate_1(_magnitude_1(_self)), _unit_1(_self));
  },
], [
  ["plus", "plusSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaXNDb21tZW5zdXJhdGUoYW5PYmplY3QpLmlmIHsKCQkJUXVhbnRpdHkoCgkJCQlzZWxmLm1hZ25pdHVkZSArIGFuT2JqZWN0Lm1hZ25pdHVkZSwKCQkJCXNlbGYudW5pdAoJCQkpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJys6IGludmFsaWQgb3BlcmFuZCcpCgkJfQoJfQ==",
  function (_self, _anObject) {
    return _if_3(_isCommensurate_2(_self, _anObject), function () {
      return _Quantity_2(
        _plusSign_2(_magnitude_1(_self), _magnitude_1(_anObject)),
        _unit_1(_self),
      );
    }, function () {
      return _error_2(_self, "+: invalid operand");
    });
  },
], [
  ["subtract", "hyphenMinus"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYgKyBhbk9iamVjdC5uZWdhdGUKCX0=",
  function (_self, _anObject) {
    return _plusSign_2(_self, _negate_1(_anObject));
  },
], [
  ["times", "asterisk"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmlzTnVtYmVyLmlmIHsKCQkJUXVhbnRpdHkoCgkJCQlzZWxmLm1hZ25pdHVkZSAqIGFuT2JqZWN0LAoJCQkJc2VsZi51bml0CgkJCSkKCQl9IHsKCQkJc2VsZi5lcnJvcignKjogaW52YWxpZCBvcGVyYW5kJykKCQl9Cgl9",
  function (_self, _anObject) {
    return _if_3(_isNumber_1(_anObject), function () {
      return _Quantity_2(
        _asterisk_2(_magnitude_1(_self), _anObject),
        _unit_1(_self),
      );
    }, function () {
      return _error_2(_self, "*: invalid operand");
    });
  },
]]);
_declareMethodList_3(["@Number"], "Quantity", [[
  ["Quantity"],
  ["magnitude", "unit"],
  "eyA6bWFnbml0dWRlIDp1bml0IHwKCQl1bmNoZWNrZWRRdWFudGl0eShtYWduaXR1ZGUsIHVuaXQpCgl9",
  function (_magnitude, _unit) {
    return _uncheckedQuantity_2(_magnitude, _unit);
  },
], [
  ["hertz"],
  ["self"],
  "eyA6c2VsZiB8CgkJUXVhbnRpdHkoc2VsZiwgJ2hlcnR6JykgLyogSHogKi8KCX0=",
  function (_self) {
    return _Quantity_2(_self, "hertz");
  },
], [
  ["kilograms"],
  ["self"],
  "eyA6c2VsZiB8CgkJUXVhbnRpdHkoc2VsZiwgJ2tpbG9ncmFtJykgLyoga2cgKi8KCX0=",
  function (_self) {
    return _Quantity_2(_self, "kilogram");
  },
], [
  ["metres"],
  ["self"],
  "eyA6c2VsZiB8CgkJUXVhbnRpdHkoc2VsZiwgJ21ldHJlJykgLyogbSAqLwoJfQ==",
  function (_self) {
    return _Quantity_2(_self, "metre");
  },
], [
  ["radians"],
  ["self"],
  "eyA6c2VsZiB8CgkJUXVhbnRpdHkoc2VsZiwgJ3JhZGlhbnMnKSAvKiByYWQgKi8KCX0=",
  function (_self) {
    return _Quantity_2(_self, "radians");
  },
], [
  ["seconds"],
  ["self"],
  "eyA6c2VsZiB8CgkJUXVhbnRpdHkoc2VsZiwgJ3NlY29uZCcpIC8qIHMgKi8KCX0=",
  function (_self) {
    return _Quantity_2(_self, "second");
  },
]]);
_declareMethodList_3(["@Collection"], "Quantity", [[
  ["magnitude"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KG1hZ25pdHVkZS8xKQoJfQ==",
  function (_self) {
    return _collect_2(_self, _magnitude_1);
  },
], [
  ["unit"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHVuaXQvMSkKCX0=",
  function (_self) {
    return _collect_2(_self, _unit_1);
  },
]]);
