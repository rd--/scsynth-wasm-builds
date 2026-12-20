_declareTrait_2("@CartesianCoordinates", "CartesianCoordinates");
_declareMethodList_3(["@CartesianCoordinates"], "CartesianCoordinates", [[
  ["assertIsCompatibleOperand"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJKAoJCQkoc2VsZi50eXBlTmFtZSA9IG9wZXJhbmQudHlwZU5hbWUpICYgewoJCQkJc2VsZi5zaXplID0gb3BlcmFuZC5zaXplCgkJCX0KCQkpLmlmIHsKCQkJb3BlcmFuZAoJCX0gewoJCQlzZWxmLmVycm9yKCdhc3NlcnRJc0NvbXBhdGlibGVPcGVyYW5kOiBub3Qgb2YgZXF1YWwgdHlwZSBvciBzaXplJykKCQl9Cgl9",
  function (_self, _operand) {
    return _if_3(
      _ampersand_2(
        _equalsSign_2(_typeName_1(_self), _typeName_1(_operand)),
        function () {
          return _equalsSign_2(_size_1(_self), _size_1(_operand));
        },
      ),
      function () {
        return _operand;
      },
      function () {
        return _error_2(
          _self,
          "assertIsCompatibleOperand: not of equal type or size",
        );
      },
    );
  },
], [
  ["at"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYuY29vcmRpbmF0ZXMuYXQoaW5kZXgpCgl9",
  function (_self, _index) {
    return _at_2(_coordinates_1(_self), _index);
  },
], [
  ["compare"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5hc3NlcnRJc0NvbXBhdGlibGVPcGVyYW5kKG9wZXJhbmQpOwoJCWNvbXBhcmVPbihzZWxmLCBvcGVyYW5kLCBjb29yZGluYXRlcy8xKQoJfQ==",
  function (_self, _operand) {
    _assertIsCompatibleOperand_2(_self, _operand);
    return _compareOn_3(_self, _operand, _coordinates_1);
  },
], [["dimension"], ["self"], "eyA6c2VsZiB8CgkJMEwKCX0=", function (_self) {
  return 0n;
}], [
  ["distance"],
  ["self", "other"],
  "eyA6c2VsZiA6b3RoZXIgfAoJCXNlbGYuY29vcmRpbmF0ZXMuZXVjbGlkZWFuRGlzdGFuY2UoCgkJCXNlbGYuYXNzZXJ0SXNDb21wYXRpYmxlT3BlcmFuZChvdGhlcikuY29vcmRpbmF0ZXMKCQkpCgl9",
  function (_self, _other) {
    return _euclideanDistance_2(
      _coordinates_1(_self),
      _coordinates_1(_assertIsCompatibleOperand_2(_self, _other)),
    );
  },
], [
  ["dotProduct"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCSgKCQkJc2VsZi5jb29yZGluYXRlcyAqIHNlbGYuYXNzZXJ0SXNDb21wYXRpYmxlT3BlcmFuZChhbk9iamVjdCkuY29vcmRpbmF0ZXMKCQkpLnN1bQoJfQ==",
  function (_self, _anObject) {
    return _sum_1(
      _asterisk_2(
        _coordinates_1(_self),
        _coordinates_1(_assertIsCompatibleOperand_2(_self, _anObject)),
      ),
    );
  },
], [
  ["embeddingDimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlcy5zaXplCgl9",
  function (_self) {
    return _size_1(_coordinates_1(_self));
  },
], [
  ["first"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlcy5maXJzdAoJfQ==",
  function (_self) {
    return _first_1(_coordinates_1(_self));
  },
], [
  ["isOrigin"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlcy5hbGxTYXRpc2Z5KGlzWmVyby8xKQoJfQ==",
  function (_self) {
    return _allSatisfy_2(_coordinates_1(_self), _isZero_1);
  },
], [
  ["isPlanar"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlcy5zaXplID0gMkwKCX0=",
  function (_self) {
    return _equalsSign_2(_size_1(_coordinates_1(_self)), 2n);
  },
], [
  ["negate", "hyphenMinus"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlcyA6PSBzZWxmLmNvb3JkaW5hdGVzLm5lZ2F0ZQoJfQ==",
  function (_self) {
    return _coordinatesMutateInPlace_2(_self, _negate_1(_coordinates_1(_self)));
  },
], [
  ["norm"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlcy5zcXVhcmUuc3VtLnNxcnQKCX0=",
  function (_self) {
    return _sqrt_1(_sum_1(_square_1(_coordinates_1(_self))));
  },
], [
  ["putInPlace"],
  ["self", "index", "value"],
  "eyA6c2VsZiA6aW5kZXggOnZhbHVlIHwKCQlzZWxmLmNvb3JkaW5hdGVzLnB1dCEoaW5kZXgsIHZhbHVlKQoJfQ==",
  function (_self, _index, _value) {
    return _putInPlace_3(_coordinates_1(_self), _index, _value);
  },
], [
  ["second"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlcy5zZWNvbmQKCX0=",
  function (_self) {
    return _second_1(_coordinates_1(_self));
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlcy5zaXplCgl9",
  function (_self) {
    return _size_1(_coordinates_1(_self));
  },
], [
  ["x"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlcy5hdCgxTCkKCX0=",
  function (_self) {
    return _at_2(_coordinates_1(_self), 1n);
  },
], [
  ["xInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuY29vcmRpbmF0ZXMucHV0ISgxTCwgYW5PYmplY3QpCgl9",
  function (_self, _anObject) {
    return _putInPlace_3(_coordinates_1(_self), 1n, _anObject);
  },
], [
  ["y"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHYgPSBzZWxmLmNvb3JkaW5hdGVzOwoJCSh2LnNpemUgPCAyTCkuaWYgewoJCQlzZWxmLmVycm9yKCdAQ2FydGVzaWFuQ29vcmRpbmF0ZXM+Pnk6IG5vIHknKQoJCX0gewoJCQl2LmF0KDJMKQoJCX0KCX0=",
  function (_self) {
    let _v = _coordinates_1(_self);
    return _if_3(_lessThanSign_2(_size_1(_v), 2n), function () {
      return _error_2(_self, "@CartesianCoordinates>>y: no y");
    }, function () {
      return _at_2(_v, 2n);
    });
  },
], [
  ["yInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuY29vcmRpbmF0ZXMucHV0ISgyTCwgYW5PYmplY3QpCgl9",
  function (_self, _anObject) {
    return _putInPlace_3(_coordinates_1(_self), 2n, _anObject);
  },
], [
  ["z"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHYgPSBzZWxmLmNvb3JkaW5hdGVzOwoJCSh2LnNpemUgPCAzTCkuaWYgewoJCQlzZWxmLmVycm9yKCdAQ2FydGVzaWFuQ29vcmRpbmF0ZXM+Pno6IG5vIHonKQoJCX0gewoJCQl2LmF0KDNMKQoJCX0KCX0=",
  function (_self) {
    let _v = _coordinates_1(_self);
    return _if_3(_lessThanSign_2(_size_1(_v), 3n), function () {
      return _error_2(_self, "@CartesianCoordinates>>z: no z");
    }, function () {
      return _at_2(_v, 3n);
    });
  },
], [
  ["zInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuY29vcmRpbmF0ZXMucHV0ISgzTCwgYW5PYmplY3QpCgl9",
  function (_self, _anObject) {
    return _putInPlace_3(_coordinates_1(_self), 3n, _anObject);
  },
]]);
_declareType_6(
  "CartesianCoordinates",
  false,
  "CartesianCoordinates",
  [
    "@Object",
    "@Copy",
    "@Store",
    "@Equal",
    "@Compare",
    "@At",
    "@Indices",
    "@Put",
    "@CartesianCoordinates",
  ],
  ["coordinates"],
  "List",
);
_declareMethodList_3(["CartesianCoordinates"], "CartesianCoordinates", [[
  ["CartesianCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  function (_self) {
    return _self;
  },
], [
  ["Record"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaXplLmNhc2VPZigKCQkJWwoJCQkJMkwgLT4geyAoeDogc2VsZi54LCB5OiBzZWxmLnkpIH0sCgkJCQkzTCAtPiB7ICh4OiBzZWxmLngsIHk6IHNlbGYueSwgejogc2VsZi56KSB9LAoJCQkJNEwgLT4geyAoeDogc2VsZi54LCB5OiBzZWxmLnksIHo6IHNlbGYueiwgdzogc2VsZi53KSB9CgkJCV0KCQkpIHsKCQkJc2VsZi5lcnJvcignUmVjb3JkOiBub3QgeCx5IG9yIHgseSx6IG9yIHgseix5LHcnKQoJCX0KCX0=",
  function (_self) {
    return _caseOf_3(_size_1(_self), [
      _hyphenMinusGreaterThanSign_2(2n, function () {
        return _Record_1([["x", _x_1(_self)], ["y", _y_1(_self)]]);
      }),
      _hyphenMinusGreaterThanSign_2(3n, function () {
        return _Record_1([["x", _x_1(_self)], ["y", _y_1(_self)], [
          "z",
          _z_1(_self),
        ]]);
      }),
      _hyphenMinusGreaterThanSign_2(4n, function () {
        return _Record_1([["x", _x_1(_self)], ["y", _y_1(_self)], [
          "z",
          _z_1(_self),
        ], ["w", _w_1(_self)]]);
      }),
    ], function () {
      return _error_2(_self, "Record: not x,y or x,y,z or x,z,y,w");
    });
  },
], [
  ["cross"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJQ2FydGVzaWFuQ29vcmRpbmF0ZXMoCgkJCXUuY29vcmRpbmF0ZXMuY3Jvc3MoCgkJCQl1LmFzc2VydElzQ29tcGF0aWJsZU9wZXJhbmQodikuY29vcmRpbmF0ZXMKCQkJKQoJCSkKCX0=",
  function (_u, _v) {
    return _CartesianCoordinates_1(
      _cross_2(
        _coordinates_1(_u),
        _coordinates_1(_assertIsCompatibleOperand_2(_u, _v)),
      ),
    );
  },
], [
  ["first"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdCgxTCkKCX0=",
  function (_self) {
    return _at_2(_self, 1n);
  },
], [
  ["postCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlcyA6PSBzZWxmLmNvb3JkaW5hdGVzLmNvcHkKCX0=",
  function (_self) {
    return _coordinatesMutateInPlace_2(_self, _copy_1(_coordinates_1(_self)));
  },
], [
  ["second"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdCgyTCkKCX0=",
  function (_self) {
    return _at_2(_self, 2n);
  },
], [
  ["third"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdCgzTCkKCX0=",
  function (_self) {
    return _at_2(_self, 3n);
  },
], [
  ["xy"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ2FydGVzaWFuQ29vcmRpbmF0ZXMoW3NlbGYueCwgc2VsZi55XSkKCX0=",
  function (_self) {
    return _CartesianCoordinates_1([_x_1(_self), _y_1(_self)]);
  },
], [
  ["xz"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ2FydGVzaWFuQ29vcmRpbmF0ZXMoW3NlbGYueCwgc2VsZi56XSkKCX0=",
  function (_self) {
    return _CartesianCoordinates_1([_x_1(_self), _z_1(_self)]);
  },
], [
  ["yz"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ2FydGVzaWFuQ29vcmRpbmF0ZXMoW3NlbGYueSwgc2VsZi56XSkKCX0=",
  function (_self) {
    return _CartesianCoordinates_1([_y_1(_self), _z_1(_self)]);
  },
]]);
_declareMethodList_3(["List"], "CartesianCoordinates", [[
  ["CartesianCoordinates", "listToCartesianCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkQ2FydGVzaWFuQ29vcmRpbmF0ZXMoc2VsZikKCX0=",
  function (_self) {
    return _uncheckedCartesianCoordinates_1(_self);
  },
]]);
_declareMethodList_3(["Record"], "CartesianCoordinates", [[
  ["CartesianCoordinates", "recordToCartesianCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaXplLmNhc2VPZigKCQkJWwoJCQkJMkwgLT4gewoJCQkJCWxldCAoeDogeCwgeTogeSkgPSBzZWxmOwoJCQkJCUNhcnRlc2lhbkNvb3JkaW5hdGVzKFt4IHldKQoJCQkJfSwKCQkJCTNMIC0+IHsKCQkJCQlsZXQgKHg6IHgsIHk6IHksIHo6IHopID0gc2VsZjsKCQkJCQlDYXJ0ZXNpYW5Db29yZGluYXRlcyhbeCB5IHpdKQoJCQkJfSwKCQkJCTRMIC0+IHsKCQkJCQlsZXQgKHg6IHgsIHk6IHksIHo6IHosIHc6IHcpID0gc2VsZjsKCQkJCQlDYXJ0ZXNpYW5Db29yZGluYXRlcyhbeCB5IHogd10pCgkJCQl9CgkJCV0KCQkpIHsKCQkJc2VsZi5lcnJvcignQ2FydGVzaWFuQ29vcmRpbmF0ZXM6IG5vdCB4LHkgb3IgeCx5LHogb3IgeCx5LHosdycpCgkJfQoJfQ==",
  function (_self) {
    return _caseOf_3(_size_1(_self), [
      _hyphenMinusGreaterThanSign_2(2n, function () {
        let __SplVar1 = _assertIsOfSize_2(_self, 2n);
        let _x = _at_2(__SplVar1, "x");
        let _y = _at_2(__SplVar1, "y");
        return _CartesianCoordinates_1([_x, _y]);
      }),
      _hyphenMinusGreaterThanSign_2(3n, function () {
        let __SplVar2 = _assertIsOfSize_2(_self, 3n);
        let _x = _at_2(__SplVar2, "x");
        let _y = _at_2(__SplVar2, "y");
        let _z = _at_2(__SplVar2, "z");
        return _CartesianCoordinates_1([_x, _y, _z]);
      }),
      _hyphenMinusGreaterThanSign_2(4n, function () {
        let __SplVar3 = _assertIsOfSize_2(_self, 4n);
        let _x = _at_2(__SplVar3, "x");
        let _y = _at_2(__SplVar3, "y");
        let _z = _at_2(__SplVar3, "z");
        let _w = _at_2(__SplVar3, "w");
        return _CartesianCoordinates_1([_x, _y, _z, _w]);
      }),
    ], function () {
      return _error_2(
        _self,
        "CartesianCoordinates: not x,y or x,y,z or x,y,z,w",
      );
    });
  },
]]);
_declareMethodList_3(["List"], "CartesianCoordinates", [[
  ["curvilinearProjection"],
  ["self", "radius"],
  "eyA6c2VsZiA6cmFkaXVzIHwKCQlzZWxmLmF0VmVjdG9yT3JFbGVtZW50d2lzZSB7IDp2IHwKCQkJbGV0IFt4LCB5LCB6XSA9IHY7CgkJCWxldCBkID0gKHguc3F1YXJlICsgeS5zcXVhcmUgKyB6LnNxdWFyZSkuc3FydDsKCQkJWyh4ICogcmFkaXVzKSAvIGQsICh5ICogcmFkaXVzKSAvIGRdCgkJfQoJfQ==",
  function (_self, _radius) {
    return _atVectorOrElementwise_2(_self, function (_v) {
      let __SplVar4 = _assertIsOfSize_2(_v, 3n);
      let _x = _at_2(__SplVar4, 1n);
      let _y = _at_2(__SplVar4, 2n);
      let _z = _at_2(__SplVar4, 3n);
      let _d = _sqrt_1(
        _plusSign_2(_plusSign_2(_square_1(_x), _square_1(_y)), _square_1(_z)),
      );
      return [
        _solidus_2(_asterisk_2(_x, _radius), _d),
        _solidus_2(_asterisk_2(_y, _radius), _d),
      ];
    });
  },
], [
  ["curvilinearProjection"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jdXJ2aWxpbmVhclByb2plY3Rpb24oMS4wKQoJfQ==",
  function (_self) {
    return _curvilinearProjection_2(_self, 1.0);
  },
]]);
