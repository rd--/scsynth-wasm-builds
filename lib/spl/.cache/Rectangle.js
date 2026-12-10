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
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Polygon_1(_vertexCoordinates_1(_self));
  }, ["self"]),
], [
  ["arcLength"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wZXJpbWV0ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _perimeter_1(_self);
  }, ["self"]),
], [
  ["area"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGggPSBzZWxmLmhlaWdodDsKCQlsZXQgdyA9IHNlbGYud2lkdGg7CgkJKAoJCQloIDw9IDAgfCB7CgkJCQl3IDw9IDAKCQkJfQoJCSkuaWYgewoJCQkwCgkJfSB7CgkJCXcgKiBoCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _h = _height_1(_self);
    let _w = _width_1(_self);
    return _if_3(
      _verticalLine_2(
        _lessThanSignEqualsSign_2(_h, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _lessThanSignEqualsSign_2(_w, 0n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(_w, _h);
      }, []),
    );
  }, ["self"]),
], [
  ["boundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLmxvd2VyTGVmdCwKCQkJc2VsZi51cHBlclJpZ2h0CgkJXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_lowerLeft_1(_self), _upperRight_1(_self)];
  }, ["self"]),
], [
  ["center"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sb3dlckxlZnQgKyBzZWxmLnVwcGVyUmlnaHQgLyAyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(
      _plusSign_2(_lowerLeft_1(_self), _upperRight_1(_self)),
      2n,
    );
  }, ["self"]),
], [
  ["centerLeft"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYubGVmdCwgc2VsZi5jZW50ZXJbMl1dCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_left_1(_self), _at_2(_center_1(_self), 2n)];
  }, ["self"]),
], [
  ["centerRight"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYucmlnaHQsIHNlbGYuY2VudGVyWzJdXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_right_1(_self), _at_2(_center_1(_self), 2n)];
  }, ["self"]),
], [
  ["centroid"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jZW50ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _center_1(_self);
  }, ["self"]),
], [
  ["circumcircle"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ2lyY2xlKHNlbGYuY2VudGVyLCBzZWxmLmNpcmN1bXJhZGl1cykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Circle_2(_center_1(_self), _circumradius_1(_self));
  }, ["self"]),
], [
  ["circumradius"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYud2lkdGguc3F1YXJlICsgc2VsZi5oZWlnaHQuc3F1YXJlKS5zcXJ0Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sqrt_1(
      _plusSign_2(_square_1(_width_1(_self)), _square_1(_height_1(_self))),
    );
  }, ["self"]),
], [
  ["containsPoint"],
  ["self", "aPoint"],
  "eyA6c2VsZiA6YVBvaW50IHwKCQkoc2VsZi5sb3dlckxlZnQgPD0gYVBvaW50KS5hbGxUcnVlICYgewoJCQkoYVBvaW50IDwgc2VsZi51cHBlclJpZ2h0KS5hbGxUcnVlCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aPoint) {
    /* Statements */
    return _ampersand_2(
      _allTrue_1(_lessThanSignEqualsSign_2(_lowerLeft_1(_self), _aPoint)),
      sl.annotateFunction(function () {
        /* Statements */
        return _allTrue_1(_lessThanSign_2(_aPoint, _upperRight_1(_self)));
      }, []),
    );
  }, ["self", "aPoint"]),
], [
  ["dimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJMgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 2n;
  }, ["self"]),
], [
  ["embeddingDimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJMgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 2n;
  }, ["self"]),
], [
  ["encompass"],
  ["self", "aPoint"],
  "eyA6c2VsZiA6YVBvaW50IHwKCQlSZWN0YW5nbGUoCgkJCXNlbGYubG93ZXJMZWZ0Lm1pbihhUG9pbnQpLAoJCQlzZWxmLnVwcGVyUmlnaHQubWF4KGFQb2ludCkKCQkpCgl9",
  sl.annotateFunction(function (_self, _aPoint) {
    /* Statements */
    return _Rectangle_2(
      _min_2(_lowerLeft_1(_self), _aPoint),
      _max_2(_upperRight_1(_self), _aPoint),
    );
  }, ["self", "aPoint"]),
], [
  ["extent"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51cHBlclJpZ2h0IC0gc2VsZi5sb3dlckxlZnQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hyphenMinus_2(_upperRight_1(_self), _lowerLeft_1(_self));
  }, ["self"]),
], [
  ["faceCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJMQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 1n;
  }, ["self"]),
], [
  ["faceIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJW1sxIC4uIDRdXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_listRange_2(1n, 4n)];
  }, ["self"]),
], [
  ["height"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51cHBlclJpZ2h0WzJdIC0gc2VsZi5sb3dlckxlZnRbMl0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hyphenMinus_2(
      _at_2(_upperRight_1(_self), 2n),
      _at_2(_lowerLeft_1(_self), 2n),
    );
  }, ["self"]),
], [
  ["incircle"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ2lyY2xlKHNlbGYuY2VudGVyLCBzZWxmLmlucmFkaXVzKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Circle_2(_center_1(_self), _inradius_1(_self));
  }, ["self"]),
], [
  ["includesX"],
  ["self", "x"],
  "eyA6c2VsZiA6eCB8CgkJc2VsZi5sZWZ0IDw9IHggJiB7CgkJCXNlbGYucmlnaHQgPj0geAoJCX0KCX0=",
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    return _ampersand_2(
      _lessThanSignEqualsSign_2(_left_1(_self), _x),
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSignEqualsSign_2(_right_1(_self), _x);
      }, []),
    );
  }, ["self", "x"]),
], [
  ["includesY"],
  ["self", "y"],
  "eyA6c2VsZiA6eSB8CgkJc2VsZi5sb3dlciA8PSB5ICYgewoJCQlzZWxmLnVwcGVyID49IHkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _y) {
    /* Statements */
    return _ampersand_2(
      _lessThanSignEqualsSign_2(_lower_1(_self), _y),
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSignEqualsSign_2(_upper_1(_self), _y);
      }, []),
    );
  }, ["self", "y"]),
], [
  ["inradius"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1NxdWFyZS5pZiB7CgkJCXNlbGYud2lkdGggLyAyCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ1JlY3RhbmdsZT4+aW5yYWRpdXM6IG5vdCBzcXVhcmUnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isSquare_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(_width_1(_self), 2n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Rectangle>>inradius: not square");
      }, []),
    );
  }, ["self"]),
], [
  ["intersect"],
  ["self", "aRectangle"],
  "eyA6c2VsZiA6YVJlY3RhbmdsZSB8CgkJUmVjdGFuZ2xlKAoJCQlzZWxmLmxvd2VyTGVmdC5tYXgoYVJlY3RhbmdsZS5sb3dlckxlZnQpLAoJCQlzZWxmLnVwcGVyUmlnaHQubWluKGFSZWN0YW5nbGUudXBwZXJSaWdodCkKCQkpCgl9",
  sl.annotateFunction(function (_self, _aRectangle) {
    /* Statements */
    return _Rectangle_2(
      _max_2(_lowerLeft_1(_self), _lowerLeft_1(_aRectangle)),
      _min_2(_upperRight_1(_self), _upperRight_1(_aRectangle)),
    );
  }, ["self", "aRectangle"]),
], [
  ["intersects"],
  ["self", "aRectangle"],
  "eyA6c2VsZiA6YVJlY3RhbmdsZSB8CgkJbGV0IGxsID0gc2VsZi5sb3dlckxlZnQubWF4KGFSZWN0YW5nbGUubG93ZXJMZWZ0KTsKCQlsZXQgdXIgPSBzZWxmLnVwcGVyUmlnaHQubWluKGFSZWN0YW5nbGUudXBwZXJSaWdodCk7CgkJbGwgPCB1cgoJfQ==",
  sl.annotateFunction(function (_self, _aRectangle) {
    /* Statements */
    let _ll = _max_2(_lowerLeft_1(_self), _lowerLeft_1(_aRectangle));
    let _ur = _min_2(_upperRight_1(_self), _upperRight_1(_aRectangle));
    return _lessThanSign_2(_ll, _ur);
  }, ["self", "aRectangle"]),
], [
  ["intersectsAny"],
  ["self", "rectangleList"],
  "eyA6c2VsZiA6cmVjdGFuZ2xlTGlzdCB8CgkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCXJlY3RhbmdsZUxpc3QuZG8geyA6ciB8CgkJCQlzZWxmLmludGVyc2VjdHMocikuaWZUcnVlIHsKCQkJCQl0cnVlLnJldHVybgoJCQkJfQoJCQl9OwoJCQlmYWxzZQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _rectangleList) {
    /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      ); /* Statements */
      _do_2(
        _rectangleList,
        sl.annotateFunction(function (_r) {
          /* Statements */
          return _ifTrue_2(
            _intersects_2(_self, _r),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(true);
            }, []),
          );
        }, ["r"]),
      );
      return false;
    }, ["return/1"]));
  }, ["self", "rectangleList"]),
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc1JlY3RhbmdsZSAmIHsKCQkJYUZ1bmN0aW9uKHNlbGYubG93ZXJMZWZ0LCBhbk9iamVjdC5sb3dlckxlZnQpICYgewoJCQkJYUZ1bmN0aW9uKHNlbGYudXBwZXJSaWdodCwgYW5PYmplY3QudXBwZXJSaWdodCkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    ); /* Statements */
    return _ampersand_2(
      _isRectangle_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _aFunction_2(_lowerLeft_1(_self), _lowerLeft_1(_anObject)),
          sl.annotateFunction(function () {
            /* Statements */
            return _aFunction_2(_upperRight_1(_self), _upperRight_1(_anObject));
          }, []),
        );
      }, []),
    );
  }, ["self", "anObject", "aFunction/2"]),
], [
  ["isSquare"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi53aWR0aCA9IHNlbGYuaGVpZ2h0Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_width_1(_self), _height_1(_self));
  }, ["self"]),
], [
  ["left"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sb3dlckxlZnRbMV0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_lowerLeft_1(_self), 1n);
  }, ["self"]),
], [
  ["lower"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sb3dlckxlZnRbMl0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_lowerLeft_1(_self), 2n);
  }, ["self"]),
], [
  ["lowerCenter"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYuY2VudGVyWzFdLCBzZWxmLmxvd2VyXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_at_2(_center_1(_self), 1n), _lower_1(_self)];
  }, ["self"]),
], [
  ["lowerHalf"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmVjdGFuZ2xlKHNlbGYubG93ZXJMZWZ0LCBzZWxmLmNlbnRlclJpZ2h0KQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Rectangle_2(_lowerLeft_1(_self), _centerRight_1(_self));
  }, ["self"]),
], [
  ["lowerLeftQuadrant"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmVjdGFuZ2xlKHNlbGYubG93ZXJMZWZ0LCBzZWxmLmNlbnRlcikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Rectangle_2(_lowerLeft_1(_self), _center_1(_self));
  }, ["self"]),
], [
  ["lowerRight"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLnVwcGVyUmlnaHRbMV0sCgkJCXNlbGYubG93ZXJMZWZ0WzJdCgkJXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_at_2(_upperRight_1(_self), 1n), _at_2(_lowerLeft_1(_self), 2n)];
  }, ["self"]),
], [
  ["lowerRightQuadrant"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmVjdGFuZ2xlKHNlbGYubG93ZXJDZW50ZXIsIHNlbGYuY2VudGVyUmlnaHQpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Rectangle_2(_lowerCenter_1(_self), _centerRight_1(_self));
  }, ["self"]),
], [
  ["merge"],
  ["self", "aRectangle"],
  "eyA6c2VsZiA6YVJlY3RhbmdsZSB8CgkJUmVjdGFuZ2xlKAoJCQlzZWxmLmxvd2VyTGVmdC5taW4oYVJlY3RhbmdsZS5sb3dlckxlZnQpLAoJCQlzZWxmLnVwcGVyUmlnaHQubWF4KGFSZWN0YW5nbGUudXBwZXJSaWdodCkKCQkpCgl9",
  sl.annotateFunction(function (_self, _aRectangle) {
    /* Statements */
    return _Rectangle_2(
      _min_2(_lowerLeft_1(_self), _lowerLeft_1(_aRectangle)),
      _max_2(_upperRight_1(_self), _upperRight_1(_aRectangle)),
    );
  }, ["self", "aRectangle"]),
], [
  ["midpointPolygon"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5taWRwb2ludFBvbHlnb24uUG9seWdvbgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Polygon_1(_midpointPolygon_1(_vertexCoordinates_1(_self)));
  }, ["self"]),
], [
  ["perimeter"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYud2lkdGggKyBzZWxmLmhlaWdodCkgKiAyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_plusSign_2(_width_1(_self), _height_1(_self)), 2n);
  }, ["self"]),
], [
  ["pointAtFraction"],
  ["self", "relativePoint"],
  "eyA6c2VsZiA6cmVsYXRpdmVQb2ludCB8CgkJc2VsZi5sb3dlckxlZnQgKyAoc2VsZi5leHRlbnQgKiByZWxhdGl2ZVBvaW50KQoJfQ==",
  sl.annotateFunction(function (_self, _relativePoint) {
    /* Statements */
    return _plusSign_2(
      _lowerLeft_1(_self),
      _asterisk_2(_extent_1(_self), _relativePoint),
    );
  }, ["self", "relativePoint"]),
], [
  ["randomPoint"],
  ["self", "rng", "shape"],
  "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJewoJCQlzZWxmLnBvaW50QXRGcmFjdGlvbigKCQkJCVsKCQkJCQlybmcubmV4dFJhbmRvbUZsb2F0LAoJCQkJCXJuZy5uZXh0UmFuZG9tRmxvYXQKCQkJCV0KCQkJKQoJCX0gISBzaGFwZQoJfQ==",
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _pointAtFraction_2(_self, [
          _nextRandomFloat_1(_rng),
          _nextRandomFloat_1(_rng),
        ]);
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
], [
  ["right"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51cHBlclJpZ2h0WzFdCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_upperRight_1(_self), 1n);
  }, ["self"]),
], [
  ["rotate"],
  ["self", "theta", "center"],
  "eyA6c2VsZiA6dGhldGEgOmNlbnRlciB8CgkJc2VsZi5Qb2x5Z29uLnJvdGF0ZSh0aGV0YSwgY2VudGVyKQoJfQ==",
  sl.annotateFunction(function (_self, _theta, _center) {
    /* Statements */
    return _rotate_3(_Polygon_1(_self), _theta, _center);
  }, ["self", "theta", "center"]),
], [
  ["rotate"],
  ["self", "theta"],
  "eyA6c2VsZiA6dGhldGEgfAoJCXNlbGYucm90YXRlKHRoZXRhLCBzZWxmLmNlbnRyb2lkKQoJfQ==",
  sl.annotateFunction(function (_self, _theta) {
    /* Statements */
    return _rotate_3(_self, _theta, _centroid_1(_self));
  }, ["self", "theta"]),
], [
  ["scale"],
  ["self", "m"],
  "eyA6c2VsZiA6bSB8CgkJbGV0IGMgPSBzZWxmLmNlbnRlcjsKCQlsZXQgZSA9IHNlbGYuZXh0ZW50ICogbTsKCQljZW50ZXJlZFJlY3RhbmdsZShjLCBlKQoJfQ==",
  sl.annotateFunction(function (_self, _m) {
    /* Statements */
    let _c = _center_1(_self);
    let _e = _asterisk_2(_extent_1(_self), _m);
    return _centeredRectangle_2(_c, _e);
  }, ["self", "m"]),
], [
  ["svgFragment"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJbGV0IHByZWNpc2lvbiA9IG9wdGlvbnNbJ3ByZWNpc2lvbiddOwoJCSc8cmVjdCB4PSIlIiB5PSIlIiB3aWR0aD0iJSIgaGVpZ2h0PSIlIiAvPicuZm9ybWF0KFsKCQkJc2VsZi5sZWZ0LmRlY2ltYWxTdHJpbmdUb1NjYWxlKHByZWNpc2lvbiksCgkJCXNlbGYubG93ZXIuZGVjaW1hbFN0cmluZ1RvU2NhbGUocHJlY2lzaW9uKSwKCQkJc2VsZi53aWR0aC5kZWNpbWFsU3RyaW5nVG9TY2FsZShwcmVjaXNpb24pLAoJCQlzZWxmLmhlaWdodC5kZWNpbWFsU3RyaW5nVG9TY2FsZShwcmVjaXNpb24pCgkJXSkKCX0=",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    let _precision = _at_2(_options, "precision");
    return _format_2('<rect x="%" y="%" width="%" height="%" />', [
      _decimalStringToScale_2(_left_1(_self), _precision),
      _decimalStringToScale_2(_lower_1(_self), _precision),
      _decimalStringToScale_2(_width_1(_self), _precision),
      _decimalStringToScale_2(_height_1(_self), _precision),
    ]);
  }, ["self", "options"]),
], [
  ["swallow"],
  ["self", "aRectangle"],
  "eyA6c2VsZiA6YVJlY3RhbmdsZSB8CgkJc2VsZi5sb3dlckxlZnQgOj0gc2VsZi5sb3dlckxlZnQubWluKGFSZWN0YW5nbGUubG93ZXJMZWZ0KTsKCQlzZWxmLnVwcGVyUmlnaHQgOj0gc2VsZi51cHBlclJpZ2h0Lm1heChhUmVjdGFuZ2xlLnVwcGVyUmlnaHQpCgl9",
  sl.annotateFunction(function (_self, _aRectangle) {
    /* Statements */
    _lowerLeftMutateInPlace_2(
      _self,
      _min_2(_lowerLeft_1(_self), _lowerLeft_1(_aRectangle)),
    );
    return _upperRightMutateInPlace_2(
      _self,
      _max_2(_upperRight_1(_self), _upperRight_1(_aRectangle)),
    );
  }, ["self", "aRectangle"]),
], [
  ["translate"],
  ["self", "factor"],
  "eyA6c2VsZiA6ZmFjdG9yIHwKCQlSZWN0YW5nbGUoCgkJCXNlbGYubG93ZXJMZWZ0ICsgZmFjdG9yLAoJCQlzZWxmLnVwcGVyUmlnaHQgKyBmYWN0b3IKCQkpCgl9",
  sl.annotateFunction(function (_self, _factor) {
    /* Statements */
    return _Rectangle_2(
      _plusSign_2(_lowerLeft_1(_self), _factor),
      _plusSign_2(_upperRight_1(_self), _factor),
    );
  }, ["self", "factor"]),
], [
  ["upper"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51cHBlclJpZ2h0WzJdCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_upperRight_1(_self), 2n);
  }, ["self"]),
], [
  ["upperCenter"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYuY2VudGVyWzFdLCBzZWxmLnVwcGVyXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_at_2(_center_1(_self), 1n), _upper_1(_self)];
  }, ["self"]),
], [
  ["upperHalf"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmVjdGFuZ2xlKHNlbGYuY2VudGVyTGVmdCwgc2VsZi51cHBlclJpZ2h0KQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Rectangle_2(_centerLeft_1(_self), _upperRight_1(_self));
  }, ["self"]),
], [
  ["upperLeft"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLmxvd2VyTGVmdFsxXSwKCQkJc2VsZi51cHBlclJpZ2h0WzJdCgkJXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_at_2(_lowerLeft_1(_self), 1n), _at_2(_upperRight_1(_self), 2n)];
  }, ["self"]),
], [
  ["upperLeftQuadrant"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmVjdGFuZ2xlKHNlbGYuY2VudGVyTGVmdCwgc2VsZi51cHBlckNlbnRlcikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Rectangle_2(_centerLeft_1(_self), _upperCenter_1(_self));
  }, ["self"]),
], [
  ["upperRightQuadrant"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmVjdGFuZ2xlKHNlbGYuY2VudGVyLCBzZWxmLnVwcGVyUmlnaHQpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Rectangle_2(_center_1(_self), _upperRight_1(_self));
  }, ["self"]),
], [
  ["vertexCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLmxvd2VyTGVmdAoJCQlzZWxmLmxvd2VyUmlnaHQKCQkJc2VsZi51cHBlclJpZ2h0CgkJCXNlbGYudXBwZXJMZWZ0CgkJXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [
      _lowerLeft_1(_self),
      _lowerRight_1(_self),
      _upperRight_1(_self),
      _upperLeft_1(_self),
    ];
  }, ["self"]),
], [
  ["vertexCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJNAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 4n;
  }, ["self"]),
], [
  ["width"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51cHBlclJpZ2h0WzFdIC0gc2VsZi5sb3dlckxlZnRbMV0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hyphenMinus_2(
      _at_2(_upperRight_1(_self), 1n),
      _at_2(_lowerLeft_1(_self), 1n),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Rectangle", [[
  ["Rectangle"],
  ["lowerLeft", "upperRight"],
  "eyA6bG93ZXJMZWZ0IDp1cHBlclJpZ2h0IHwKCQkobG93ZXJMZWZ0LnJhbmsgPiAxKS5pZiB7CgkJCWxvd2VyTGVmdC53aXRoQ29sbGVjdCh1cHBlclJpZ2h0Lm5lc3QsIFJlY3RhbmdsZS8yKQoJCX0gewoJCQl1bmNoZWNrZWRSZWN0YW5nbGUobG93ZXJMZWZ0LCB1cHBlclJpZ2h0KQoJCX0KCX0=",
  sl.annotateFunction(function (_lowerLeft, _upperRight) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_rank_1(_lowerLeft), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _withCollect_3(_lowerLeft, _nest_1(_upperRight), _Rectangle_2);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedRectangle_2(_lowerLeft, _upperRight);
      }, []),
    );
  }, ["lowerLeft", "upperRight"]),
], [
  ["Rectangle", "listToRectangle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdE1hdHJpeE9yRWxlbWVudHdpc2UgeyA6bSB8CgkJCWxldCBbbG93ZXJMZWZ0LCB1cHBlclJpZ2h0XSA9IG07CgkJCVJlY3RhbmdsZShsb3dlckxlZnQsIHVwcGVyUmlnaHQpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atMatrixOrElementwise_2(
      _self,
      sl.annotateFunction(function (_m) {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_m, 2n);
        let _lowerLeft = _at_2(__SplVar1, 1n);
        let _upperRight = _at_2(__SplVar1, 2n);
        return _Rectangle_2(_lowerLeft, _upperRight);
      }, ["m"]),
    );
  }, ["self"]),
], [
  ["boundingBoxMerging"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGxvd2VyTGVmdCA9IHNlbGZbMV1bMV07CgkJbGV0IHVwcGVyUmlnaHQgPSBzZWxmWzFdWzJdOwoJCXNlbGYuYWxsQnV0Rmlyc3REbyB7IDplYWNoIHwKCQkJbG93ZXJMZWZ0IDo9IGxvd2VyTGVmdC5taW4oZWFjaFsxXSk7CgkJCXVwcGVyUmlnaHQgOj0gdXBwZXJSaWdodC5tYXgoZWFjaFsyXSkKCQl9OwoJCVtsb3dlckxlZnQsIHVwcGVyUmlnaHRdCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _lowerLeft = _at_2(_at_2(_self, 1n), 1n);
    let _upperRight = _at_2(_at_2(_self, 1n), 2n);
    _allButFirstDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        _lowerLeft = _min_2(_lowerLeft, _at_2(_each, 1n));
        return _upperRight = _max_2(_upperRight, _at_2(_each, 2n));
      }, ["each"]),
    );
    return [_lowerLeft, _upperRight];
  }, ["self"]),
], [
  ["centeredRectangle"],
  ["centerPoint", "extentPoint"],
  "eyA6Y2VudGVyUG9pbnQgOmV4dGVudFBvaW50IHwKCQlsZXQgaGFsZiA9IGV4dGVudFBvaW50IC8gMjsKCQlSZWN0YW5nbGUoY2VudGVyUG9pbnQgLSBoYWxmLCBjZW50ZXJQb2ludCArIGhhbGYpCgl9",
  sl.annotateFunction(function (_centerPoint, _extentPoint) {
    /* Statements */
    let _half = _solidus_2(_extentPoint, 2n);
    return _Rectangle_2(
      _hyphenMinus_2(_centerPoint, _half),
      _plusSign_2(_centerPoint, _half),
    );
  }, ["centerPoint", "extentPoint"]),
], [
  ["computeBoundingBoxRectangle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFJlY3RhbmdsZShzZWxmWzFdLCBzZWxmWzFdKTsKCQlzZWxmLmFsbEJ1dEZpcnN0RG8geyA6YVBvaW50IHwKCQkJYW5zd2VyLnN3YWxsb3coUmVjdGFuZ2xlKGFQb2ludCwgYVBvaW50KSkKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _Rectangle_2(_at_2(_self, 1n), _at_2(_self, 1n));
    _allButFirstDo_2(
      _self,
      sl.annotateFunction(function (_aPoint) {
        /* Statements */
        return _swallow_2(_answer, _Rectangle_2(_aPoint, _aPoint));
      }, ["aPoint"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["rectangleMerging"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ib3VuZGluZ0JveE1lcmdpbmcuUmVjdGFuZ2xlCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Rectangle_1(_boundingBoxMerging_1(_self));
  }, ["self"]),
], [
  ["unitSquare"],
  ["center"],
  "eyA6Y2VudGVyIHwKCQlSZWN0YW5nbGUoCgkJCWNlbnRlciAtIFswLjUsIDAuNV0sCgkJCWNlbnRlciArIFswLjUsIDAuNV0KCQkpCgl9",
  sl.annotateFunction(function (_center) {
    /* Statements */
    return _Rectangle_2(
      _hyphenMinus_2(_center, [0.5, 0.5]),
      _plusSign_2(_center, [0.5, 0.5]),
    );
  }, ["center"]),
]]);
