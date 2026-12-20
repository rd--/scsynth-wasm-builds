_declareType_6(
  "InfiniteLine",
  false,
  "InfiniteLine",
  ["@Object", "@Store", "@Equal"],
  ["point", "vector"],
  "List",
);
_declareMethodList_3(["InfiniteLine"], "InfiniteLine", [[
  ["GeneralisedCircle", "infiniteLineToGeneralisedCircle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGYubGluZUVxdWF0aW9uOwoJCUdlbmVyYWxpc2VkQ2lyY2xlKDAsIENvbXBsZXgoYSwgLTEgKiBiKSwgMiAqIGMpCgl9",
  function (_self) {
    let __SplVar1 = _assertIsOfSize_2(_lineEquation_1(_self), 3n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    let _c = _at_2(__SplVar1, 3n);
    return _GeneralisedCircle_3(
      0n,
      _Complex_2(_a, _asterisk_2(-1n, _b)),
      _asterisk_2(2n, _c),
    );
  },
], [["dimension"], ["self"], "eyA6c2VsZiB8CgkJMQoJfQ==", function (_self) {
  return 1n;
}], [
  ["embeddingDimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wb2ludC5zaXplCgl9",
  function (_self) {
    return _size_1(_point_1(_self));
  },
], [
  ["implicitEquation"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGYubGluZUVxdWF0aW9uOwoJCXsgOnggOnkgfAoJCQkoYSAqIHgpICsgKGIgKiB5KSArIGMKCQl9Cgl9",
  function (_self) {
    let __SplVar2 = _assertIsOfSize_2(_lineEquation_1(_self), 3n);
    let _a = _at_2(__SplVar2, 1n);
    let _b = _at_2(__SplVar2, 2n);
    let _c = _at_2(__SplVar2, 3n);
    return function (_x, _y) {
      return _plusSign_2(
        _plusSign_2(_asterisk_2(_a, _x), _asterisk_2(_b, _y)),
        _c,
      );
    };
  },
], [
  ["lineEquation"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtwLCBxXSA9IHNlbGYudmVydGV4Q29vcmRpbmF0ZXM7CgkJbGluZUVxdWF0aW9uKHAsIHEpCgl9",
  function (_self) {
    let __SplVar3 = _assertIsOfSize_2(_vertexCoordinates_1(_self), 2n);
    let _p = _at_2(__SplVar3, 1n);
    let _q = _at_2(__SplVar3, 2n);
    return _lineEquation_2(_p, _q);
  },
], [
  ["polynomial"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFt4LCB5XSA9IHNlbGYucG9pbnQ7CgkJbGV0IFtpLCBqXSA9IHNlbGYudmVjdG9yOwoJCWxldCBtID0gaiAvIGk7CgkJbGV0IGMgPSB5IC0gKG0gKiB4KTsKCQlVbml2YXJpYXRlUG9seW5vbWlhbChbYywgbV0pCgl9",
  function (_self) {
    let __SplVar4 = _assertIsOfSize_2(_point_1(_self), 2n);
    let _x = _at_2(__SplVar4, 1n);
    let _y = _at_2(__SplVar4, 2n);
    let __SplVar5 = _assertIsOfSize_2(_vector_1(_self), 2n);
    let _i = _at_2(__SplVar5, 1n);
    let _j = _at_2(__SplVar5, 2n);
    let _m = _solidus_2(_j, _i);
    let _c = _hyphenMinus_2(_y, _asterisk_2(_m, _x));
    return _UnivariatePolynomial_1([_c, _m]);
  },
], [
  ["slope"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFt4LCB5XSA9IHNlbGYudmVjdG9yOwoJCXkgLyB4Cgl9",
  function (_self) {
    let __SplVar6 = _assertIsOfSize_2(_vector_1(_self), 2n);
    let _x = _at_2(__SplVar6, 1n);
    let _y = _at_2(__SplVar6, 2n);
    return _solidus_2(_y, _x);
  },
], [
  ["slopeInterceptForm"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFt4LCB5XSA9IHNlbGYucG9pbnQ7CgkJbGV0IFtpLCBqXSA9IHNlbGYudmVjdG9yOwoJCWxldCBtID0gaiAvIGk7CgkJbGV0IGMgPSB5IC0gKG0gKiB4KTsKCQlbbSwgY10KCX0=",
  function (_self) {
    let __SplVar7 = _assertIsOfSize_2(_point_1(_self), 2n);
    let _x = _at_2(__SplVar7, 1n);
    let _y = _at_2(__SplVar7, 2n);
    let __SplVar8 = _assertIsOfSize_2(_vector_1(_self), 2n);
    let _i = _at_2(__SplVar8, 1n);
    let _j = _at_2(__SplVar8, 2n);
    let _m = _solidus_2(_j, _i);
    let _c = _hyphenMinus_2(_y, _asterisk_2(_m, _x));
    return [_m, _c];
  },
], [
  ["theta"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtfLCB0aGV0YV0gPSBzZWxmLnZlY3Rvci50b1BvbGFyQ29vcmRpbmF0ZXM7CgkJdGhldGEKCX0=",
  function (_self) {
    let __SplVar9 = _assertIsOfSize_2(
      _toPolarCoordinates_1(_vector_1(_self)),
      2n,
    );
    let __SplUnused11 = _at_2(__SplVar9, 1n);
    let _theta = _at_2(__SplVar9, 2n);
    return _theta;
  },
], [
  ["vertexCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHAgPSBzZWxmLnBvaW50OwoJCWxldCBxID0gcCArIHNlbGYudmVjdG9yOwoJCVtwLCBxXQoJfQ==",
  function (_self) {
    let _p = _point_1(_self);
    let _q = _plusSign_2(_p, _vector_1(_self));
    return [_p, _q];
  },
]]);
_declareMethodList_3(["List"], "InfiniteLine", [[
  ["InfiniteLine"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtwMSwgcDJdID0gc2VsZjsKCQlJbmZpbml0ZUxpbmUocDEsIHAyIC0gcDEpCgl9",
  function (_self) {
    let __SplVar10 = _assertIsOfSize_2(_self, 2n);
    let _p1 = _at_2(__SplVar10, 1n);
    let _p2 = _at_2(__SplVar10, 2n);
    return _InfiniteLine_2(_p1, _hyphenMinus_2(_p2, _p1));
  },
], [
  ["InfiniteLine"],
  ["aPoint", "aVector"],
  "eyA6YVBvaW50IDphVmVjdG9yIHwKCQl1bmNoZWNrZWRJbmZpbml0ZUxpbmUoYVBvaW50LCBhVmVjdG9yKQoJfQ==",
  function (_aPoint, _aVector) {
    return _uncheckedInfiniteLine_2(_aPoint, _aVector);
  },
]]);
_declareMethodList_3(["Float", "@ImplicitFloat"], "InfiniteLine", [[
  ["InfiniteLine"],
  ["a", "b", "c"],
  "eyA6YSA6YiA6YyB8CgkJKGEgPSAwTCkuaWYgewoJCQkoYiA9IDBMKS5pZiB7CgkJCQlbYSBiIGNdLmVycm9yKCdhPWI9MCcpCgkJCX0gewoJCQkJbGV0IHkgPSBjLi0gLyBiOwoJCQkJSW5maW5pdGVMaW5lKFswTCB5OyAxTCB5XSkKCQkJfQoJCX0gewoJCQkoYiA9IDBMKS5pZiB7CgkJCQlsZXQgeCA9IGMuLSAvIGE7CgkJCQlJbmZpbml0ZUxpbmUoW3ggMEw7IHggMUxdKQoJCQl9IHsKCQkJCWxldCB5MSA9IGMuLSAvIGI7CgkJCQlsZXQgeTIgPSAoYy4tIC0gYSkgLyBiOwoJCQkJSW5maW5pdGVMaW5lKFswTCB5MTsgMUwgeTJdKQoJCQl9CgkJfQoJfQ==",
  function (_a, _b, _c) {
    return _if_3(_equalsSign_2(_a, 0n), function () {
      return _if_3(_equalsSign_2(_b, 0n), function () {
        return _error_2([_a, _b, _c], "a=b=0");
      }, function () {
        let _y = _solidus_2(_hyphenMinus_1(_c), _b);
        return _InfiniteLine_1([[0n, _y], [1n, _y]]);
      });
    }, function () {
      return _if_3(_equalsSign_2(_b, 0n), function () {
        let _x = _solidus_2(_hyphenMinus_1(_c), _a);
        return _InfiniteLine_1([[_x, 0n], [_x, 1n]]);
      }, function () {
        let _y1 = _solidus_2(_hyphenMinus_1(_c), _b);
        let _y2 = _solidus_2(_hyphenMinus_2(_hyphenMinus_1(_c), _a), _b);
        return _InfiniteLine_1([[0n, _y1], [1n, _y2]]);
      });
    });
  },
]]);
