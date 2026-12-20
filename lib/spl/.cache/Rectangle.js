_declareType_6(
  "Rectangle",
  false,
  "Rectangle",
  ["@Object", "@Store", "@Equal", "@Geometry"],
  ["lowerLeft", "upperRight"],
  "List",
);
_declareMethodList_3(["Rectangle"], "Rectangle", [[
  ["Polygon", "rectangleToPolygon"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5Qb2x5Z29uCgl9",
  function (_self) {
    return _Polygon_1(_vertexCoordinates_1(_self));
  },
], [
  ["arcLength"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wZXJpbWV0ZXIKCX0=",
  function (_self) {
    return _perimeter_1(_self);
  },
], [
  ["area"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGggPSBzZWxmLmhlaWdodDsKCQlsZXQgdyA9IHNlbGYud2lkdGg7CgkJKAoJCQloIDw9IDAgfCB7CgkJCQl3IDw9IDAKCQkJfQoJCSkuaWYgewoJCQkwCgkJfSB7CgkJCXcgKiBoCgkJfQoJfQ==",
  function (_self) {
    let _h = _height_1(_self);
    let _w = _width_1(_self);
    return _if_3(
      _verticalLine_2(_lessThanSignEqualsSign_2(_h, 0n), function () {
        return _lessThanSignEqualsSign_2(_w, 0n);
      }),
      function () {
        return 0n;
      },
      function () {
        return _asterisk_2(_w, _h);
      },
    );
  },
], [
  ["boundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLmxvd2VyTGVmdCwKCQkJc2VsZi51cHBlclJpZ2h0CgkJXQoJfQ==",
  function (_self) {
    return [_lowerLeft_1(_self), _upperRight_1(_self)];
  },
], [
  ["center"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sb3dlckxlZnQgKyBzZWxmLnVwcGVyUmlnaHQgLyAyCgl9",
  function (_self) {
    return _solidus_2(
      _plusSign_2(_lowerLeft_1(_self), _upperRight_1(_self)),
      2n,
    );
  },
], [
  ["centerLeft"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYubGVmdCwgc2VsZi5jZW50ZXJbMl1dCgl9",
  function (_self) {
    return [_left_1(_self), _at_2(_center_1(_self), 2n)];
  },
], [
  ["centerRight"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYucmlnaHQsIHNlbGYuY2VudGVyWzJdXQoJfQ==",
  function (_self) {
    return [_right_1(_self), _at_2(_center_1(_self), 2n)];
  },
], [
  ["centroid"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jZW50ZXIKCX0=",
  function (_self) {
    return _center_1(_self);
  },
], [
  ["circumcircle"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ2lyY2xlKHNlbGYuY2VudGVyLCBzZWxmLmNpcmN1bXJhZGl1cykKCX0=",
  function (_self) {
    return _Circle_2(_center_1(_self), _circumradius_1(_self));
  },
], [
  ["circumradius"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYud2lkdGguc3F1YXJlICsgc2VsZi5oZWlnaHQuc3F1YXJlKS5zcXJ0Cgl9",
  function (_self) {
    return _sqrt_1(
      _plusSign_2(_square_1(_width_1(_self)), _square_1(_height_1(_self))),
    );
  },
], [
  ["containsPoint"],
  ["self", "aPoint"],
  "eyA6c2VsZiA6YVBvaW50IHwKCQkoc2VsZi5sb3dlckxlZnQgPD0gYVBvaW50KS5hbGxUcnVlICYgewoJCQkoYVBvaW50IDwgc2VsZi51cHBlclJpZ2h0KS5hbGxUcnVlCgkJfQoJfQ==",
  function (_self, _aPoint) {
    return _ampersand_2(
      _allTrue_1(_lessThanSignEqualsSign_2(_lowerLeft_1(_self), _aPoint)),
      function () {
        return _allTrue_1(_lessThanSign_2(_aPoint, _upperRight_1(_self)));
      },
    );
  },
], [["dimension"], ["self"], "eyA6c2VsZiB8CgkJMgoJfQ==", function (_self) {
  return 2n;
}], [
  ["embeddingDimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJMgoJfQ==",
  function (_self) {
    return 2n;
  },
], [
  ["encompass"],
  ["self", "aPoint"],
  "eyA6c2VsZiA6YVBvaW50IHwKCQlSZWN0YW5nbGUoCgkJCXNlbGYubG93ZXJMZWZ0Lm1pbihhUG9pbnQpLAoJCQlzZWxmLnVwcGVyUmlnaHQubWF4KGFQb2ludCkKCQkpCgl9",
  function (_self, _aPoint) {
    return _Rectangle_2(
      _min_2(_lowerLeft_1(_self), _aPoint),
      _max_2(_upperRight_1(_self), _aPoint),
    );
  },
], [
  ["extent"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51cHBlclJpZ2h0IC0gc2VsZi5sb3dlckxlZnQKCX0=",
  function (_self) {
    return _hyphenMinus_2(_upperRight_1(_self), _lowerLeft_1(_self));
  },
], [["faceCount"], ["self"], "eyA6c2VsZiB8CgkJMQoJfQ==", function (_self) {
  return 1n;
}], [
  ["faceIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJW1sxIC4uIDRdXQoJfQ==",
  function (_self) {
    return [_listRange_2(1n, 4n)];
  },
], [
  ["height"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51cHBlclJpZ2h0WzJdIC0gc2VsZi5sb3dlckxlZnRbMl0KCX0=",
  function (_self) {
    return _hyphenMinus_2(
      _at_2(_upperRight_1(_self), 2n),
      _at_2(_lowerLeft_1(_self), 2n),
    );
  },
], [
  ["incircle"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ2lyY2xlKHNlbGYuY2VudGVyLCBzZWxmLmlucmFkaXVzKQoJfQ==",
  function (_self) {
    return _Circle_2(_center_1(_self), _inradius_1(_self));
  },
], [
  ["includesX"],
  ["self", "x"],
  "eyA6c2VsZiA6eCB8CgkJc2VsZi5sZWZ0IDw9IHggJiB7CgkJCXNlbGYucmlnaHQgPj0geAoJCX0KCX0=",
  function (_self, _x) {
    return _ampersand_2(
      _lessThanSignEqualsSign_2(_left_1(_self), _x),
      function () {
        return _greaterThanSignEqualsSign_2(_right_1(_self), _x);
      },
    );
  },
], [
  ["includesY"],
  ["self", "y"],
  "eyA6c2VsZiA6eSB8CgkJc2VsZi5sb3dlciA8PSB5ICYgewoJCQlzZWxmLnVwcGVyID49IHkKCQl9Cgl9",
  function (_self, _y) {
    return _ampersand_2(
      _lessThanSignEqualsSign_2(_lower_1(_self), _y),
      function () {
        return _greaterThanSignEqualsSign_2(_upper_1(_self), _y);
      },
    );
  },
], [
  ["inradius"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1NxdWFyZS5pZiB7CgkJCXNlbGYud2lkdGggLyAyCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ1JlY3RhbmdsZT4+aW5yYWRpdXM6IG5vdCBzcXVhcmUnKQoJCX0KCX0=",
  function (_self) {
    return _if_3(_isSquare_1(_self), function () {
      return _solidus_2(_width_1(_self), 2n);
    }, function () {
      return _error_2(_self, "Rectangle>>inradius: not square");
    });
  },
], [
  ["intersect"],
  ["self", "aRectangle"],
  "eyA6c2VsZiA6YVJlY3RhbmdsZSB8CgkJUmVjdGFuZ2xlKAoJCQlzZWxmLmxvd2VyTGVmdC5tYXgoYVJlY3RhbmdsZS5sb3dlckxlZnQpLAoJCQlzZWxmLnVwcGVyUmlnaHQubWluKGFSZWN0YW5nbGUudXBwZXJSaWdodCkKCQkpCgl9",
  function (_self, _aRectangle) {
    return _Rectangle_2(
      _max_2(_lowerLeft_1(_self), _lowerLeft_1(_aRectangle)),
      _min_2(_upperRight_1(_self), _upperRight_1(_aRectangle)),
    );
  },
], [
  ["intersects"],
  ["self", "aRectangle"],
  "eyA6c2VsZiA6YVJlY3RhbmdsZSB8CgkJbGV0IGxsID0gc2VsZi5sb3dlckxlZnQubWF4KGFSZWN0YW5nbGUubG93ZXJMZWZ0KTsKCQlsZXQgdXIgPSBzZWxmLnVwcGVyUmlnaHQubWluKGFSZWN0YW5nbGUudXBwZXJSaWdodCk7CgkJbGwgPCB1cgoJfQ==",
  function (_self, _aRectangle) {
    let _ll = _max_2(_lowerLeft_1(_self), _lowerLeft_1(_aRectangle));
    let _ur = _min_2(_upperRight_1(_self), _upperRight_1(_aRectangle));
    return _lessThanSign_2(_ll, _ur);
  },
], [
  ["intersectsAny"],
  ["self", "rectangleList"],
  "eyA6c2VsZiA6cmVjdGFuZ2xlTGlzdCB8CgkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCXJlY3RhbmdsZUxpc3QuZG8geyA6ciB8CgkJCQlzZWxmLmludGVyc2VjdHMocikuaWZUcnVlIHsKCQkJCQl0cnVlLnJldHVybgoJCQkJfQoJCQl9OwoJCQlmYWxzZQoJCX0KCX0=",
  function (_self, _rectangleList) {
    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _do_2(_rectangleList, function (_r) {
        return _ifTrue_2(_intersects_2(_self, _r), function () {
          return _return_1(true);
        });
      });
      return false;
    });
  },
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc1JlY3RhbmdsZSAmIHsKCQkJYUZ1bmN0aW9uKHNlbGYubG93ZXJMZWZ0LCBhbk9iamVjdC5sb3dlckxlZnQpICYgewoJCQkJYUZ1bmN0aW9uKHNlbGYudXBwZXJSaWdodCwgYW5PYmplY3QudXBwZXJSaWdodCkKCQkJfQoJCX0KCX0=",
  function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    );

    return _ampersand_2(_isRectangle_1(_anObject), function () {
      return _ampersand_2(
        _aFunction_2(_lowerLeft_1(_self), _lowerLeft_1(_anObject)),
        function () {
          return _aFunction_2(_upperRight_1(_self), _upperRight_1(_anObject));
        },
      );
    });
  },
], [
  ["isSquare"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi53aWR0aCA9IHNlbGYuaGVpZ2h0Cgl9",
  function (_self) {
    return _equalsSign_2(_width_1(_self), _height_1(_self));
  },
], [
  ["left"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sb3dlckxlZnRbMV0KCX0=",
  function (_self) {
    return _at_2(_lowerLeft_1(_self), 1n);
  },
], [
  ["lower"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sb3dlckxlZnRbMl0KCX0=",
  function (_self) {
    return _at_2(_lowerLeft_1(_self), 2n);
  },
], [
  ["lowerCenter"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYuY2VudGVyWzFdLCBzZWxmLmxvd2VyXQoJfQ==",
  function (_self) {
    return [_at_2(_center_1(_self), 1n), _lower_1(_self)];
  },
], [
  ["lowerHalf"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmVjdGFuZ2xlKHNlbGYubG93ZXJMZWZ0LCBzZWxmLmNlbnRlclJpZ2h0KQoJfQ==",
  function (_self) {
    return _Rectangle_2(_lowerLeft_1(_self), _centerRight_1(_self));
  },
], [
  ["lowerLeftQuadrant"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmVjdGFuZ2xlKHNlbGYubG93ZXJMZWZ0LCBzZWxmLmNlbnRlcikKCX0=",
  function (_self) {
    return _Rectangle_2(_lowerLeft_1(_self), _center_1(_self));
  },
], [
  ["lowerRight"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLnVwcGVyUmlnaHRbMV0sCgkJCXNlbGYubG93ZXJMZWZ0WzJdCgkJXQoJfQ==",
  function (_self) {
    return [_at_2(_upperRight_1(_self), 1n), _at_2(_lowerLeft_1(_self), 2n)];
  },
], [
  ["lowerRightQuadrant"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmVjdGFuZ2xlKHNlbGYubG93ZXJDZW50ZXIsIHNlbGYuY2VudGVyUmlnaHQpCgl9",
  function (_self) {
    return _Rectangle_2(_lowerCenter_1(_self), _centerRight_1(_self));
  },
], [
  ["merge"],
  ["self", "aRectangle"],
  "eyA6c2VsZiA6YVJlY3RhbmdsZSB8CgkJUmVjdGFuZ2xlKAoJCQlzZWxmLmxvd2VyTGVmdC5taW4oYVJlY3RhbmdsZS5sb3dlckxlZnQpLAoJCQlzZWxmLnVwcGVyUmlnaHQubWF4KGFSZWN0YW5nbGUudXBwZXJSaWdodCkKCQkpCgl9",
  function (_self, _aRectangle) {
    return _Rectangle_2(
      _min_2(_lowerLeft_1(_self), _lowerLeft_1(_aRectangle)),
      _max_2(_upperRight_1(_self), _upperRight_1(_aRectangle)),
    );
  },
], [
  ["midpointPolygon"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5taWRwb2ludFBvbHlnb24uUG9seWdvbgoJfQ==",
  function (_self) {
    return _Polygon_1(_midpointPolygon_1(_vertexCoordinates_1(_self)));
  },
], [
  ["perimeter"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYud2lkdGggKyBzZWxmLmhlaWdodCkgKiAyCgl9",
  function (_self) {
    return _asterisk_2(_plusSign_2(_width_1(_self), _height_1(_self)), 2n);
  },
], [
  ["pointAtFraction"],
  ["self", "relativePoint"],
  "eyA6c2VsZiA6cmVsYXRpdmVQb2ludCB8CgkJc2VsZi5sb3dlckxlZnQgKyAoc2VsZi5leHRlbnQgKiByZWxhdGl2ZVBvaW50KQoJfQ==",
  function (_self, _relativePoint) {
    return _plusSign_2(
      _lowerLeft_1(_self),
      _asterisk_2(_extent_1(_self), _relativePoint),
    );
  },
], [
  ["randomPoint"],
  ["self", "rng", "shape"],
  "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJewoJCQlzZWxmLnBvaW50QXRGcmFjdGlvbigKCQkJCVsKCQkJCQlybmcubmV4dFJhbmRvbUZsb2F0LAoJCQkJCXJuZy5uZXh0UmFuZG9tRmxvYXQKCQkJCV0KCQkJKQoJCX0gISBzaGFwZQoJfQ==",
  function (_self, _rng, _shape) {
    return _exclamationMark_2(function () {
      return _pointAtFraction_2(_self, [
        _nextRandomFloat_1(_rng),
        _nextRandomFloat_1(_rng),
      ]);
    }, _shape);
  },
], [
  ["right"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51cHBlclJpZ2h0WzFdCgl9",
  function (_self) {
    return _at_2(_upperRight_1(_self), 1n);
  },
], [
  ["rotate"],
  ["self", "theta", "center"],
  "eyA6c2VsZiA6dGhldGEgOmNlbnRlciB8CgkJc2VsZi5Qb2x5Z29uLnJvdGF0ZSh0aGV0YSwgY2VudGVyKQoJfQ==",
  function (_self, _theta, _center) {
    return _rotate_3(_Polygon_1(_self), _theta, _center);
  },
], [
  ["rotate"],
  ["self", "theta"],
  "eyA6c2VsZiA6dGhldGEgfAoJCXNlbGYucm90YXRlKHRoZXRhLCBzZWxmLmNlbnRyb2lkKQoJfQ==",
  function (_self, _theta) {
    return _rotate_3(_self, _theta, _centroid_1(_self));
  },
], [
  ["scale"],
  ["self", "m"],
  "eyA6c2VsZiA6bSB8CgkJbGV0IGMgPSBzZWxmLmNlbnRlcjsKCQlsZXQgZSA9IHNlbGYuZXh0ZW50ICogbTsKCQljZW50ZXJlZFJlY3RhbmdsZShjLCBlKQoJfQ==",
  function (_self, _m) {
    let _c = _center_1(_self);
    let _e = _asterisk_2(_extent_1(_self), _m);
    return _centeredRectangle_2(_c, _e);
  },
], [
  ["svgFragment"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJbGV0IHByZWNpc2lvbiA9IG9wdGlvbnNbJ3ByZWNpc2lvbiddOwoJCSc8cmVjdCB4PSIlIiB5PSIlIiB3aWR0aD0iJSIgaGVpZ2h0PSIlIiAvPicuZm9ybWF0KFsKCQkJc2VsZi5sZWZ0LmRlY2ltYWxTdHJpbmdUb1NjYWxlKHByZWNpc2lvbiksCgkJCXNlbGYubG93ZXIuZGVjaW1hbFN0cmluZ1RvU2NhbGUocHJlY2lzaW9uKSwKCQkJc2VsZi53aWR0aC5kZWNpbWFsU3RyaW5nVG9TY2FsZShwcmVjaXNpb24pLAoJCQlzZWxmLmhlaWdodC5kZWNpbWFsU3RyaW5nVG9TY2FsZShwcmVjaXNpb24pCgkJXSkKCX0=",
  function (_self, _options) {
    let _precision = _at_2(_options, "precision");
    return _format_2('<rect x="%" y="%" width="%" height="%" />', [
      _decimalStringToScale_2(_left_1(_self), _precision),
      _decimalStringToScale_2(_lower_1(_self), _precision),
      _decimalStringToScale_2(_width_1(_self), _precision),
      _decimalStringToScale_2(_height_1(_self), _precision),
    ]);
  },
], [
  ["swallow"],
  ["self", "aRectangle"],
  "eyA6c2VsZiA6YVJlY3RhbmdsZSB8CgkJc2VsZi5sb3dlckxlZnQgOj0gc2VsZi5sb3dlckxlZnQubWluKGFSZWN0YW5nbGUubG93ZXJMZWZ0KTsKCQlzZWxmLnVwcGVyUmlnaHQgOj0gc2VsZi51cHBlclJpZ2h0Lm1heChhUmVjdGFuZ2xlLnVwcGVyUmlnaHQpCgl9",
  function (_self, _aRectangle) {
    _lowerLeftMutateInPlace_2(
      _self,
      _min_2(_lowerLeft_1(_self), _lowerLeft_1(_aRectangle)),
    );
    return _upperRightMutateInPlace_2(
      _self,
      _max_2(_upperRight_1(_self), _upperRight_1(_aRectangle)),
    );
  },
], [
  ["translate"],
  ["self", "factor"],
  "eyA6c2VsZiA6ZmFjdG9yIHwKCQlSZWN0YW5nbGUoCgkJCXNlbGYubG93ZXJMZWZ0ICsgZmFjdG9yLAoJCQlzZWxmLnVwcGVyUmlnaHQgKyBmYWN0b3IKCQkpCgl9",
  function (_self, _factor) {
    return _Rectangle_2(
      _plusSign_2(_lowerLeft_1(_self), _factor),
      _plusSign_2(_upperRight_1(_self), _factor),
    );
  },
], [
  ["upper"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51cHBlclJpZ2h0WzJdCgl9",
  function (_self) {
    return _at_2(_upperRight_1(_self), 2n);
  },
], [
  ["upperCenter"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYuY2VudGVyWzFdLCBzZWxmLnVwcGVyXQoJfQ==",
  function (_self) {
    return [_at_2(_center_1(_self), 1n), _upper_1(_self)];
  },
], [
  ["upperHalf"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmVjdGFuZ2xlKHNlbGYuY2VudGVyTGVmdCwgc2VsZi51cHBlclJpZ2h0KQoJfQ==",
  function (_self) {
    return _Rectangle_2(_centerLeft_1(_self), _upperRight_1(_self));
  },
], [
  ["upperLeft"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLmxvd2VyTGVmdFsxXSwKCQkJc2VsZi51cHBlclJpZ2h0WzJdCgkJXQoJfQ==",
  function (_self) {
    return [_at_2(_lowerLeft_1(_self), 1n), _at_2(_upperRight_1(_self), 2n)];
  },
], [
  ["upperLeftQuadrant"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmVjdGFuZ2xlKHNlbGYuY2VudGVyTGVmdCwgc2VsZi51cHBlckNlbnRlcikKCX0=",
  function (_self) {
    return _Rectangle_2(_centerLeft_1(_self), _upperCenter_1(_self));
  },
], [
  ["upperRightQuadrant"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmVjdGFuZ2xlKHNlbGYuY2VudGVyLCBzZWxmLnVwcGVyUmlnaHQpCgl9",
  function (_self) {
    return _Rectangle_2(_center_1(_self), _upperRight_1(_self));
  },
], [
  ["vertexCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLmxvd2VyTGVmdAoJCQlzZWxmLmxvd2VyUmlnaHQKCQkJc2VsZi51cHBlclJpZ2h0CgkJCXNlbGYudXBwZXJMZWZ0CgkJXQoJfQ==",
  function (_self) {
    return [
      _lowerLeft_1(_self),
      _lowerRight_1(_self),
      _upperRight_1(_self),
      _upperLeft_1(_self),
    ];
  },
], [["vertexCount"], ["self"], "eyA6c2VsZiB8CgkJNAoJfQ==", function (_self) {
  return 4n;
}], [
  ["width"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51cHBlclJpZ2h0WzFdIC0gc2VsZi5sb3dlckxlZnRbMV0KCX0=",
  function (_self) {
    return _hyphenMinus_2(
      _at_2(_upperRight_1(_self), 1n),
      _at_2(_lowerLeft_1(_self), 1n),
    );
  },
]]);
_declareMethodList_3(["List"], "Rectangle", [[
  ["Rectangle"],
  ["lowerLeft", "upperRight"],
  "eyA6bG93ZXJMZWZ0IDp1cHBlclJpZ2h0IHwKCQkobG93ZXJMZWZ0LnJhbmsgPiAxKS5pZiB7CgkJCWxvd2VyTGVmdC53aXRoQ29sbGVjdCh1cHBlclJpZ2h0Lm5lc3QsIFJlY3RhbmdsZS8yKQoJCX0gewoJCQl1bmNoZWNrZWRSZWN0YW5nbGUobG93ZXJMZWZ0LCB1cHBlclJpZ2h0KQoJCX0KCX0=",
  function (_lowerLeft, _upperRight) {
    return _if_3(_greaterThanSign_2(_rank_1(_lowerLeft), 1n), function () {
      return _withCollect_3(_lowerLeft, _nest_1(_upperRight), _Rectangle_2);
    }, function () {
      return _uncheckedRectangle_2(_lowerLeft, _upperRight);
    });
  },
], [
  ["Rectangle", "listToRectangle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdE1hdHJpeE9yRWxlbWVudHdpc2UgeyA6bSB8CgkJCWxldCBbbG93ZXJMZWZ0LCB1cHBlclJpZ2h0XSA9IG07CgkJCVJlY3RhbmdsZShsb3dlckxlZnQsIHVwcGVyUmlnaHQpCgkJfQoJfQ==",
  function (_self) {
    return _atMatrixOrElementwise_2(_self, function (_m) {
      let __SplVar1 = _assertIsOfSize_2(_m, 2n);
      let _lowerLeft = _at_2(__SplVar1, 1n);
      let _upperRight = _at_2(__SplVar1, 2n);
      return _Rectangle_2(_lowerLeft, _upperRight);
    });
  },
], [
  ["boundingBoxMerging"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGxvd2VyTGVmdCA9IHNlbGZbMV1bMV07CgkJbGV0IHVwcGVyUmlnaHQgPSBzZWxmWzFdWzJdOwoJCXNlbGYuYWxsQnV0Rmlyc3REbyB7IDplYWNoIHwKCQkJbG93ZXJMZWZ0IDo9IGxvd2VyTGVmdC5taW4oZWFjaFsxXSk7CgkJCXVwcGVyUmlnaHQgOj0gdXBwZXJSaWdodC5tYXgoZWFjaFsyXSkKCQl9OwoJCVtsb3dlckxlZnQsIHVwcGVyUmlnaHRdCgl9",
  function (_self) {
    let _lowerLeft = _at_2(_at_2(_self, 1n), 1n);
    let _upperRight = _at_2(_at_2(_self, 1n), 2n);
    _allButFirstDo_2(_self, function (_each) {
      _lowerLeft = _min_2(_lowerLeft, _at_2(_each, 1n));
      return _upperRight = _max_2(_upperRight, _at_2(_each, 2n));
    });
    return [_lowerLeft, _upperRight];
  },
], [
  ["centeredRectangle"],
  ["centerPoint", "extentPoint"],
  "eyA6Y2VudGVyUG9pbnQgOmV4dGVudFBvaW50IHwKCQlsZXQgaGFsZiA9IGV4dGVudFBvaW50IC8gMjsKCQlSZWN0YW5nbGUoY2VudGVyUG9pbnQgLSBoYWxmLCBjZW50ZXJQb2ludCArIGhhbGYpCgl9",
  function (_centerPoint, _extentPoint) {
    let _half = _solidus_2(_extentPoint, 2n);
    return _Rectangle_2(
      _hyphenMinus_2(_centerPoint, _half),
      _plusSign_2(_centerPoint, _half),
    );
  },
], [
  ["computeBoundingBoxRectangle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFJlY3RhbmdsZShzZWxmWzFdLCBzZWxmWzFdKTsKCQlzZWxmLmFsbEJ1dEZpcnN0RG8geyA6YVBvaW50IHwKCQkJYW5zd2VyLnN3YWxsb3coUmVjdGFuZ2xlKGFQb2ludCwgYVBvaW50KSkKCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_self) {
    let _answer = _Rectangle_2(_at_2(_self, 1n), _at_2(_self, 1n));
    _allButFirstDo_2(_self, function (_aPoint) {
      return _swallow_2(_answer, _Rectangle_2(_aPoint, _aPoint));
    });
    return _answer;
  },
], [
  ["rectangleMerging"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ib3VuZGluZ0JveE1lcmdpbmcuUmVjdGFuZ2xlCgl9",
  function (_self) {
    return _Rectangle_1(_boundingBoxMerging_1(_self));
  },
], [
  ["unitSquare"],
  ["center"],
  "eyA6Y2VudGVyIHwKCQlSZWN0YW5nbGUoCgkJCWNlbnRlciAtIFswLjUsIDAuNV0sCgkJCWNlbnRlciArIFswLjUsIDAuNV0KCQkpCgl9",
  function (_center) {
    return _Rectangle_2(
      _hyphenMinus_2(_center, [0.5, 0.5]),
      _plusSign_2(_center, [0.5, 0.5]),
    );
  },
]]);
