/*  Requires: LibraryItem  */

_declareMethodList_3(["@Collection"], "Statistics", [[
  ["arithmeticMean"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdW0gLyBzZWxmLnNpemUKCX0=",
  function (_self) {
    return _solidus_2(_sum_1(_self), _size_1(_self));
  },
], [
  ["centralFeature"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCWxldCBuID0gc2VsZi5zaXplOwoJCWxldCBtID0gSW5maW5pdHk7CgkJbGV0IGsgPSAwOwoJCTEudG9EbyhuKSB7IDppIHwKCQkJbGV0IGQgPSAxLnRvKG4pLmNvbGxlY3QgeyA6aiB8CgkJCQlhRnVuY3Rpb24oc2VsZltpXSwgc2VsZltqXSkKCQkJfS5zdW07CgkJCShkIDwgbSkuaWZUcnVlIHsKCQkJCW0gOj0gZDsKCQkJCWsgOj0gaQoJCQl9CgkJfTsKCQlzZWxmW2tdCgl9",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    let _n = _size_1(_self);
    let _m = Infinity;
    let _k = 0n;
    _toDo_3(1n, _n, function (_i) {
      let _d = _sum_1(_collect_2(_to_2(1n, _n), function (_j) {
        return _aFunction_2(_at_2(_self, _i), _at_2(_self, _j));
      }));
      return _ifTrue_2(_lessThanSign_2(_d, _m), function () {
        _m = _d;
        return _k = _i;
      });
    });
    return _at_2(_self, _k);
  },
], [
  ["centralMoment"],
  ["self", "r"],
  "eyA6c2VsZiA6ciB8CgkJbGV0IG1lYW4gPSBzZWxmLm1lYW47CgkJKDEgLyBzZWxmLnNpemUpICogKChzZWxmIC0gbWVhbikgXiByKS5zdW0KCX0=",
  function (_self, _r) {
    let _mean = _mean_1(_self);
    return _asterisk_2(
      _solidus_2(1n, _size_1(_self)),
      _sum_1(_circumflexAccent_2(_hyphenMinus_2(_self, _mean), _r)),
    );
  },
], [
  ["contraharmonicMean"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zcXVhcmUuc3VtIC8gc2VsZi5zdW0KCX0=",
  function (_self) {
    return _solidus_2(_sum_1(_square_1(_self)), _sum_1(_self));
  },
], [
  ["geometricMean"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcm9kdWN0IF4gKDFMIC8gc2VsZi5zaXplKQoJfQ==",
  function (_self) {
    return _circumflexAccent_2(
      _product_1(_self),
      _solidus_2(1n, _size_1(_self)),
    );
  },
], [
  ["harmonicMean"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaXplIC8gc2VsZi5yZWNpcHJvY2FsLnN1bQoJfQ==",
  function (_self) {
    return _solidus_2(_size_1(_self), _sum_1(_reciprocal_1(_self)));
  },
], [
  ["integerMean", "integerAverage"],
  ["self"],
  "eyA6c2VsZiB8CgkJRnJhY3Rpb24oc2VsZi5zdW0sIHNlbGYuc2l6ZSkKCX0=",
  function (_self) {
    return _Fraction_2(_sum_1(_self), _size_1(_self));
  },
], [
  ["interquartileRange"],
  ["self", "o"],
  "eyA6c2VsZiA6byB8CgkJbGV0IFtxMSwgcTIsIHEzXSA9IHNlbGYucXVhcnRpbGVzKG8pOwoJCXEzIC0gcTEKCX0=",
  function (_self, _o) {
    let __SplVar1 = _assertIsOfSize_2(_quartiles_2(_self, _o), 3n);
    let _q1 = _at_2(__SplVar1, 1n);
    let _q2 = _at_2(__SplVar1, 2n);
    let _q3 = _at_2(__SplVar1, 3n);
    return _hyphenMinus_2(_q3, _q1);
  },
], [
  ["interquartileRange"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtxMSwgcTIsIHEzXSA9IHNlbGYucXVhcnRpbGVzOwoJCXEzIC0gcTEKCX0=",
  function (_self) {
    let __SplVar2 = _assertIsOfSize_2(_quartiles_1(_self), 3n);
    let _q1 = _at_2(__SplVar2, 1n);
    let _q2 = _at_2(__SplVar2, 2n);
    let _q3 = _at_2(__SplVar2, 3n);
    return _hyphenMinus_2(_q3, _q1);
  },
], [
  ["kurtosis"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCXNlbGYuY2VudHJhbE1vbWVudCg0KSAvIChzZWxmLmNlbnRyYWxNb21lbnQoMikgXiAyKQoJCX0gewoJCQlzZWxmLmlzTWF0cml4LmlmIHsKCQkJCXNlbGYudHJhbnNwb3NlLmNvbGxlY3Qoa3VydG9zaXMvMSkKCQkJfSB7CgkJCQkna3VydG9zaXM6IG5vdCB2ZWN0b3Igb3IgbWF0cml4Jy5lcnJvcgoJCQl9CgkJfQoJfQ==",
  function (_self) {
    return _if_3(_isVector_1(_self), function () {
      return _solidus_2(
        _centralMoment_2(_self, 4n),
        _circumflexAccent_2(_centralMoment_2(_self, 2n), 2n),
      );
    }, function () {
      return _if_3(_isMatrix_1(_self), function () {
        return _collect_2(_transpose_1(_self), _kurtosis_1);
      }, function () {
        return _error_1("kurtosis: not vector or matrix");
      });
    });
  },
], [
  ["mean", "average"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdW0gLyBzZWxmLnNpemUKCX0=",
  function (_self) {
    return _solidus_2(_sum_1(_self), _size_1(_self));
  },
], [
  ["meanDeviation"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCShzZWxmIC0gYUZ1bmN0aW9uKHNlbGYpKS5hYnMubWVhbgoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _mean_1(_abs_1(_hyphenMinus_2(_self, _aFunction_1(_self))));
  },
], [
  ["meanDeviation"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tZWFuRGV2aWF0aW9uKG1lYW4vMSkKCX0=",
  function (_self) {
    return _meanDeviation_2(_self, _mean_1);
  },
], [
  ["meanShift"],
  ["x", "d"],
  "eyA6eCA6ZCB8CgkJeC5jb2xsZWN0IHsgOmEgfAoJCQl4LnNlbGVjdCB7IDpiIHwKCQkJCWEuZXVjbGlkZWFuRGlzdGFuY2UoYikgPD0gZAoJCQl9Lm1lYW4KCQl9Cgl9",
  function (_x, _d) {
    return _collect_2(_x, function (_a) {
      return _mean_1(_select_2(_x, function (_b) {
        return _lessThanSignEqualsSign_2(_euclideanDistance_2(_a, _b), _d);
      }));
    });
  },
], [
  ["meanShift"],
  ["x", "d", "m"],
  "eyA6eCA6ZCA6bSB8CgkJbGV0IHkgPSB4Lm1lYW5TaGlmdChkKTsKCQkobSA8PSAxIHwgeyB5ID0geCB9KS5pZiB7CgkJCXkKCQl9IHsKCQkJeS5tZWFuU2hpZnQoZCwgbSAtIDEpCgkJfQoJfQ==",
  function (_x, _d, _m) {
    let _y = _meanShift_2(_x, _d);
    return _if_3(
      _verticalLine_2(_lessThanSignEqualsSign_2(_m, 1n), function () {
        return _equalsSign_2(_y, _x);
      }),
      function () {
        return _y;
      },
      function () {
        return _meanShift_3(_y, _d, _hyphenMinus_2(_m, 1n));
      },
    );
  },
], [
  ["meanSquare"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zcXVhcmUubWVhbgoJfQ==",
  function (_self) {
    return _mean_1(_square_1(_self));
  },
], [
  ["medianDeviation"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCShzZWxmIC0gbWVkaWFuKHNlbGYpKS5hYnMubWVkaWFuCgkJfSB7CgkJCXNlbGYuaXNNYXRyaXguaWYgewoJCQkJc2VsZi50cmFuc3Bvc2UuY29sbGVjdChtZWRpYW5EZXZpYXRpb24vMSkKCQkJfSB7CgkJCQlzZWxmLmVycm9yKCdtZWRpYW5EZXZpYXRpb24nKQoJCQl9CgkJfQoJfQ==",
  function (_self) {
    return _if_3(_isVector_1(_self), function () {
      return _median_1(_abs_1(_hyphenMinus_2(_self, _median_1(_self))));
    }, function () {
      return _if_3(_isMatrix_1(_self), function () {
        return _collect_2(_transpose_1(_self), _medianDeviation_1);
      }, function () {
        return _error_2(_self, "medianDeviation");
      });
    });
  },
], [
  ["moment"],
  ["self", "r"],
  "eyA6c2VsZiA6ciB8CgkJKDFMIC8gc2VsZi5zaXplKSAqIChzZWxmIF4gcikuc3VtCgl9",
  function (_self, _r) {
    return _asterisk_2(
      _solidus_2(1n, _size_1(_self)),
      _sum_1(_circumflexAccent_2(_self, _r)),
    );
  },
], [
  ["percentile"],
  ["self", "p", "o"],
  "eyA6c2VsZiA6cCA6byB8CgkJc2VsZi5xdWFudGlsZShwIC8gMTAwTCwgbykKCX0=",
  function (_self, _p, _o) {
    return _quantile_3(_self, _solidus_2(_p, 100n), _o);
  },
], [
  ["percentile"],
  ["self", "p"],
  "eyA6c2VsZiA6cCB8CgkJc2VsZi5wZXJjZW50aWxlKHAsIFswTCAxTDsgMEwgMUxdKQoJfQ==",
  function (_self, _p) {
    return _percentile_3(_self, _p, [[0n, 1n], [0n, 1n]]);
  },
], [
  ["quantile"],
  ["self", "p", "o"],
  "eyA6c2VsZiA6cCA6byB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCVNvcnRlZExpc3Qoc2VsZiwgaXNMZXNzLzIpLnF1YW50aWxlKHAsIG8pCgkJfSB7CgkJCXNlbGYuaXNNYXRyaXguaWYgewoJCQkJc2VsZi50cmFuc3Bvc2UuY29sbGVjdCB7IDplYWNoIHwKCQkJCQlTb3J0ZWRMaXN0KGVhY2gsIGlzTGVzcy8yKS5xdWFudGlsZShwLCBvKQoJCQkJfQoJCQl9IHsKCQkJCSdDb2xsZWN0aW9uPj5xdWFudGlsZTogbm90IHZlY3RvciBvciBtYXRyaXgnCgkJCX0KCQl9Cgl9",
  function (_self, _p, _o) {
    return _if_3(_isVector_1(_self), function () {
      return _quantile_3(_SortedList_2(_self, _isLess_2), _p, _o);
    }, function () {
      return _if_3(_isMatrix_1(_self), function () {
        return _collect_2(_transpose_1(_self), function (_each) {
          return _quantile_3(_SortedList_2(_each, _isLess_2), _p, _o);
        });
      }, function () {
        return "Collection>>quantile: not vector or matrix";
      });
    });
  },
], [
  ["quantile"],
  ["self", "p"],
  "eyA6c2VsZiA6cCB8CgkJc2VsZi5xdWFudGlsZShwLCBbMEwgMEw7IDFMIDBMXSkKCX0=",
  function (_self, _p) {
    return _quantile_3(_self, _p, [[0n, 0n], [1n, 0n]]);
  },
], [
  ["quartiles"],
  ["self", "o"],
  "eyA6c2VsZiA6byB8CgkJc2VsZi5xdWFudGlsZShbMUwgMkwgM0xdIC8gNEwsIG8pCgl9",
  function (_self, _o) {
    return _quantile_3(_self, _solidus_2([1n, 2n, 3n], 4n), _o);
  },
], [
  ["quartiles"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5xdWFydGlsZXMoWzEvMiAwTDsgMEwgMUxdKQoJfQ==",
  function (_self) {
    return _quartiles_2(_self, [[_Fraction_2(1n, 2n), 0n], [0n, 1n]]);
  },
], [
  ["rootMeanSquare"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zcXVhcmUubWVhbi5zcXJ0Cgl9",
  function (_self) {
    return _sqrt_1(_mean_1(_square_1(_self)));
  },
], [
  ["sampleStandardDeviation"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgLSBzZWxmLm1lYW4pLnNxdWFyZS5tZWFuLnNxcnQKCX0=",
  function (_self) {
    return _sqrt_1(_mean_1(_square_1(_hyphenMinus_2(_self, _mean_1(_self)))));
  },
], [
  ["sampleVariance"],
  ["self"],
  "eyA6c2VsZiB8CgkJKChzZWxmIC0gc2VsZi5tZWFuKSBeIDIpLnN1bSAvIHNlbGYuc2l6ZQoJfQ==",
  function (_self) {
    return _solidus_2(
      _sum_1(_circumflexAccent_2(_hyphenMinus_2(_self, _mean_1(_self)), 2n)),
      _size_1(_self),
    );
  },
], [
  ["skewness"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCXNlbGYuY2VudHJhbE1vbWVudCgzKSAvIChzZWxmLmNlbnRyYWxNb21lbnQoMikgXiAoMyAvIDIpKQoJCX0gewoJCQlzZWxmLmlzTWF0cml4LmlmIHsKCQkJCXNlbGYudHJhbnNwb3NlLmNvbGxlY3Qoc2tld25lc3MvMSkKCQkJfSB7CgkJCQknc2tld25lc3M6IG5vdCB2ZWN0b3Igb3IgbWF0cml4Jy5lcnJvcgoJCQl9CgkJfQoJfQ==",
  function (_self) {
    return _if_3(_isVector_1(_self), function () {
      return _solidus_2(
        _centralMoment_2(_self, 3n),
        _circumflexAccent_2(_centralMoment_2(_self, 2n), _solidus_2(3n, 2n)),
      );
    }, function () {
      return _if_3(_isMatrix_1(_self), function () {
        return _collect_2(_transpose_1(_self), _skewness_1);
      }, function () {
        return _error_1("skewness: not vector or matrix");
      });
    });
  },
], [
  ["standardDeviation"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52YXJpYW5jZS5zcXJ0Cgl9",
  function (_self) {
    return _sqrt_1(_variance_1(_self));
  },
], [
  ["standardizedMoment"],
  ["self", "r"],
  "eyA6c2VsZiA6ciB8CgkJc2VsZi5jZW50cmFsTW9tZW50KHIpIC8gKHNlbGYuc2FtcGxlU3RhbmRhcmREZXZpYXRpb24gXiByKQoJfQ==",
  function (_self, _r) {
    return _solidus_2(
      _centralMoment_2(_self, _r),
      _circumflexAccent_2(_sampleStandardDeviation_1(_self), _r),
    );
  },
], [
  ["stochasticVector"],
  ["self", "k"],
  "eyA6c2VsZiA6ayB8CgkJbGV0IHYgPSBMaXN0KGssIDApOwoJCXNlbGYuZG8geyA6aSB8CgkJCXZbaV0gOj0gdltpXSArIDEKCQl9OwoJCXYgLyB2LnN1bQoJfQ==",
  function (_self, _k) {
    let _v = _List_2(_k, 0n);
    _do_2(_self, function (_i) {
      return _putInPlace_3(_v, _i, _plusSign_2(_at_2(_v, _i), 1n));
    });
    return _solidus_2(_v, _sum_1(_v));
  },
], [
  ["trimmedMean"],
  ["self", "f"],
  "eyA6c2VsZiA6ZiB8CgkJbGV0IFtmMSwgZjJdID0gZjsKCQlsZXQgbiA9IHNlbGYuc2l6ZTsKCQlMaXN0VmlldygKCQkJc2VsZi5zb3J0KGlzTGVzcy8yKSwKCQkJMSArIChmMSAqIG4pLmZsb29yLAoJCQluIC0gKGYyICogbikuZmxvb3IsCgkJCTEKCQkpLm1lYW4KCX0=",
  function (_self, _f) {
    let __SplVar3 = _assertIsOfSize_2(_f, 2n);
    let _f1 = _at_2(__SplVar3, 1n);
    let _f2 = _at_2(__SplVar3, 2n);
    let _n = _size_1(_self);
    return _mean_1(
      _ListView_4(
        _sort_2(_self, _isLess_2),
        _plusSign_2(1n, _floor_1(_asterisk_2(_f1, _n))),
        _hyphenMinus_2(_n, _floor_1(_asterisk_2(_f2, _n))),
        1n,
      ),
    );
  },
], [
  ["variance"],
  ["self"],
  "eyA6c2VsZiB8CgkJKChzZWxmIC0gc2VsZi5tZWFuKSBeIDIpLnN1bSAvIChzZWxmLnNpemUgLSAxKQoJfQ==",
  function (_self) {
    return _solidus_2(
      _sum_1(_circumflexAccent_2(_hyphenMinus_2(_self, _mean_1(_self)), 2n)),
      _hyphenMinus_2(_size_1(_self), 1n),
    );
  },
], [
  ["winsorizedMean"],
  ["self", "f"],
  "eyA6c2VsZiA6ZiB8CgkJbGV0IFtmMSwgZjJdID0gZjsKCQlsZXQgbiA9IHNlbGYuc2l6ZTsKCQlsZXQgejEgPSBzZWxmLnJhbmtlZE1pbigxICsgKGYxICogbikuZmxvb3IpOwoJCWxldCB6MiA9IHNlbGYucmFua2VkTWF4KDEgKyAoZjIgKiBuKS5mbG9vcik7CgkJc2VsZi5jbGlwKHoxLCB6MikubWVhbgoJfQ==",
  function (_self, _f) {
    let __SplVar4 = _assertIsOfSize_2(_f, 2n);
    let _f1 = _at_2(__SplVar4, 1n);
    let _f2 = _at_2(__SplVar4, 2n);
    let _n = _size_1(_self);
    let _z1 = _rankedMin_2(
      _self,
      _plusSign_2(1n, _floor_1(_asterisk_2(_f1, _n))),
    );
    let _z2 = _rankedMax_2(
      _self,
      _plusSign_2(1n, _floor_1(_asterisk_2(_f2, _n))),
    );
    return _mean_1(_clip_3(_self, _z1, _z2));
  },
]]);
_declareMethodList_3(["@Sequence"], "Statistics", [[
  ["absoluteCorrelation"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJbGV0IG4gPSB1LnNpemU7CgkJKHYuc2l6ZSA9IG4pLmlmIHsKCQkJdS5kb3Qodi5jb25qdWdhdGUpIC8gbgoJCX0gewoJCQl1LmVycm9yKCdhYnNvbHV0ZUNvcnJlbGF0aW9uOiBzaXplIG1pc21hdGNoJykKCQl9Cgl9",
  function (_u, _v) {
    let _n = _size_1(_u);
    return _if_3(_equalsSign_2(_size_1(_v), _n), function () {
      return _solidus_2(_dot_2(_u, _conjugate_1(_v)), _n);
    }, function () {
      return _error_2(_u, "absoluteCorrelation: size mismatch");
    });
  },
], [
  ["absoluteCorrelationFunction"],
  ["x", "hList"],
  "eyA6eCA6aExpc3QgfAoJCWxldCBuID0geC5zaXplOwoJCWhMaXN0LmNvbGxlY3QgeyA6aCB8CgkJCTEudG8obiAtIGgpLmNvbGxlY3QgeyA6aSB8CgkJCQl4W2ldICogeFtpICsgaF0KCQkJfS5zdW0gLyBuCgkJfQoJfQ==",
  function (_x, _hList) {
    let _n = _size_1(_x);
    return _collect_2(_hList, function (_h) {
      return _solidus_2(
        _sum_1(_collect_2(_to_2(1n, _hyphenMinus_2(_n, _h)), function (_i) {
          return _asterisk_2(_at_2(_x, _i), _at_2(_x, _plusSign_2(_i, _h)));
        })),
        _n,
      );
    });
  },
], [
  ["blomqvistBeta"],
  ["v", "w"],
  "eyA6diA6dyB8CgkJKHYgLSB2Lm1lZGlhbikuc2lnbi5jb3JyZWxhdGlvbigKCQkJKHcgLSB3Lm1lZGlhbikuc2lnbgoJCSkKCX0=",
  function (_v, _w) {
    return _correlation_2(
      _sign_1(_hyphenMinus_2(_v, _median_1(_v))),
      _sign_1(_hyphenMinus_2(_w, _median_1(_w))),
    );
  },
], [
  ["correlation"],
  ["v", "w"],
  "eyA6diA6dyB8CgkJdi5pc01hdHJpeC5pZiB7CgkJCXYubWF0cml4Q29ycmVsYXRpb24odykKCQl9IHsKCQkJdi5jb3ZhcmlhbmNlKHcpIC8gKHYuc3RhbmRhcmREZXZpYXRpb24gKiB3LnN0YW5kYXJkRGV2aWF0aW9uKQoJCX0KCX0=",
  function (_v, _w) {
    return _if_3(_isMatrix_1(_v), function () {
      return _matrixCorrelation_2(_v, _w);
    }, function () {
      return _solidus_2(
        _covariance_2(_v, _w),
        _asterisk_2(_standardDeviation_1(_v), _standardDeviation_1(_w)),
      );
    });
  },
], [
  ["correlationDistance"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJbGV0IHV1ID0gKHUgLSB1Lm1lYW4pOwoJCWxldCB2diA9ICh2IC0gdi5tZWFuKTsKCQkxIC0gKCh1IC0gdS5tZWFuKS5kb3QodiAtIHYubWVhbikgLyAodXUubm9ybSAqIHZ2Lm5vcm0pKQoJfQ==",
  function (_u, _v) {
    let _uu = _hyphenMinus_2(_u, _mean_1(_u));
    let _vv = _hyphenMinus_2(_v, _mean_1(_v));
    return _hyphenMinus_2(
      1n,
      _solidus_2(
        _dot_2(
          _hyphenMinus_2(_u, _mean_1(_u)),
          _hyphenMinus_2(_v, _mean_1(_v)),
        ),
        _asterisk_2(_norm_1(_uu), _norm_1(_vv)),
      ),
    );
  },
], [
  ["correlationFunction"],
  ["x", "hList"],
  "eyA6eCA6aExpc3QgfAoJCWxldCBuID0geC5zaXplOwoJCWxldCBtdSA9IHgubWVhbjsKCQloTGlzdC5jb2xsZWN0IHsgOmggfAoJCQlsZXQgYSA9IDEudG8obiAtIGgpLmNvbGxlY3QgeyA6aSB8CgkJCQkoeFtpXSAtIG11KSAqICh4W2kgKyBoXSAtIG11KQoJCQl9LnN1bTsKCQkJbGV0IGIgPSAxLnRvKG4pLmNvbGxlY3QgeyA6aSB8CgkJCQkoeFtpXSAtIG11KS5zcXVhcmUKCQkJfS5zdW07CgkJCWEgLyBiCgkJfQoJfQ==",
  function (_x, _hList) {
    let _n = _size_1(_x);
    let _mu = _mean_1(_x);
    return _collect_2(_hList, function (_h) {
      let _a = _sum_1(
        _collect_2(_to_2(1n, _hyphenMinus_2(_n, _h)), function (_i) {
          return _asterisk_2(
            _hyphenMinus_2(_at_2(_x, _i), _mu),
            _hyphenMinus_2(_at_2(_x, _plusSign_2(_i, _h)), _mu),
          );
        }),
      );
      let _b = _sum_1(_collect_2(_to_2(1n, _n), function (_i) {
        return _square_1(_hyphenMinus_2(_at_2(_x, _i), _mu));
      }));
      return _solidus_2(_a, _b);
    });
  },
], [
  ["covariance"],
  ["v", "w"],
  "eyA6diA6dyB8CgkJdi5pc01hdHJpeC5pZiB7CgkJCXYuY3Jvc3NDb3ZhcmlhbmNlTWF0cml4KHcpCgkJfSB7CgkJCWxldCBuID0gdi5zaXplOwoJCQlsZXQgbSA9IHcuc2l6ZTsKCQkJKG4gPSBtKS5pZiB7CgkJCQkoMSAvIChuIC0gMSkpICogKHYgLSB2Lm1lYW4pLmRvdCgodyAtIHcubWVhbikuY29uanVnYXRlKQoJCQl9IHsKCQkJCVt2LCB3XS5lcnJvcignQFNlcXVlbmNlPj5jb3ZhcmlhbmNlOiB2ZWN0b3JzIG11c3QgYmUgZXF1YWwnKQoJCQl9CgkJfQoJfQ==",
  function (_v, _w) {
    return _if_3(_isMatrix_1(_v), function () {
      return _crossCovarianceMatrix_2(_v, _w);
    }, function () {
      let _n = _size_1(_v);
      let _m = _size_1(_w);
      return _if_3(_equalsSign_2(_n, _m), function () {
        return _asterisk_2(
          _solidus_2(1n, _hyphenMinus_2(_n, 1n)),
          _dot_2(
            _hyphenMinus_2(_v, _mean_1(_v)),
            _conjugate_1(_hyphenMinus_2(_w, _mean_1(_w))),
          ),
        );
      }, function () {
        return _error_2(
          [_v, _w],
          "@Sequence>>covariance: vectors must be equal",
        );
      });
    });
  },
], [
  ["covarianceFunction"],
  ["x", "hList"],
  "eyA6eCA6aExpc3QgfAoJCWxldCBuID0geC5zaXplOwoJCWxldCBtdSA9IHgubWVhbjsKCQloTGlzdC5jb2xsZWN0IHsgOmggfAoJCQkoMSAvIG4pICogMS50byhuIC0gaCkuY29sbGVjdCB7IDppIHwKCQkJCSh4W2kgKyBoXSAtIG11KSAqICh4W2ldIC0gbXUpCgkJCX0uc3VtCgkJfQoJfQ==",
  function (_x, _hList) {
    let _n = _size_1(_x);
    let _mu = _mean_1(_x);
    return _collect_2(_hList, function (_h) {
      return _asterisk_2(
        _solidus_2(1n, _n),
        _sum_1(_collect_2(_to_2(1n, _hyphenMinus_2(_n, _h)), function (_i) {
          return _asterisk_2(
            _hyphenMinus_2(_at_2(_x, _plusSign_2(_i, _h)), _mu),
            _hyphenMinus_2(_at_2(_x, _i), _mu),
          );
        })),
      );
    });
  },
], [
  ["cumulativeAverages"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHogPSAwOwoJCWxldCBrID0gMDsKCQlzZWxmLmNvbGxlY3QgeyA6eCB8CgkJCXogOj0geiArIHg7CgkJCWsgOj0gayArIDE7CgkJCXogLyBrCgkJfQoJfQ==",
  function (_self) {
    let _z = 0n;
    let _k = 0n;
    return _collect_2(_self, function (_x) {
      _z = _plusSign_2(_z, _x);
      _k = _plusSign_2(_k, 1n);
      return _solidus_2(_z, _k);
    });
  },
], [
  ["median"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5Tb3J0ZWRMaXN0KHByZWNlZGVzLzIpLm1lZGlhbgoJfQ==",
  function (_self) {
    return _median_1(_SortedList_2(_self, _precedes_2));
  },
], [
  ["spearmanRho"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJY29ycmVsYXRpb24oCgkJCXUucmFua2luZ0ZyYWN0aW9uYWwsCgkJCXYucmFua2luZ0ZyYWN0aW9uYWwKCQkpCgl9",
  function (_u, _v) {
    return _correlation_2(_rankingFractional_1(_u), _rankingFractional_1(_v));
  },
], [
  ["standardDeviation"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc01hdHJpeC5pZiB7CgkJCXNlbGYudHJhbnNwb3NlLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQllYWNoLnZhcmlhbmNlLnNxcnQKCQkJfQoJCX0gewoJCQlzZWxmLnZhcmlhbmNlLnNxcnQKCQl9Cgl9",
  function (_self) {
    return _if_3(_isMatrix_1(_self), function () {
      return _collect_2(_transpose_1(_self), function (_each) {
        return _sqrt_1(_variance_1(_each));
      });
    }, function () {
      return _sqrt_1(_variance_1(_self));
    });
  },
], [
  ["standardize"],
  ["self", "meanFunction/1", "deviationFunction/1"],
  "eyA6c2VsZiA6bWVhbkZ1bmN0aW9uLzEgOmRldmlhdGlvbkZ1bmN0aW9uLzEgfAoJCWxldCBkZXZpYXRpb24gPSBkZXZpYXRpb25GdW5jdGlvbihzZWxmKTsKCQkoZGV2aWF0aW9uID0gMCkuaWYgewoJCQlzZWxmLmVycm9yKCdAU2VxdWVuY2U+PnN0YW5kYXJkaXplOiBkZXZpYXRpb24gPSAwPycpCgkJfSB7CgkJCShzZWxmIC0gbWVhbkZ1bmN0aW9uKHNlbGYpKSAvIGRldmlhdGlvbgoJCX0KCX0=",
  function (_self, _meanFunction_1, _deviationFunction_1) {
    sl.splArityCheck(
      _meanFunction_1,
      1,
      "Function definition: _self, _meanFunction_1, _deviationFunction_1",
    );
    sl.splArityCheck(
      _deviationFunction_1,
      1,
      "Function definition: _self, _meanFunction_1, _deviationFunction_1",
    );

    let _deviation = _deviationFunction_1(_self);
    return _if_3(_equalsSign_2(_deviation, 0n), function () {
      return _error_2(_self, "@Sequence>>standardize: deviation = 0?");
    }, function () {
      return _solidus_2(
        _hyphenMinus_2(_self, _meanFunction_1(_self)),
        _deviation,
      );
    });
  },
], [
  ["standardize"],
  ["self", "meanFunction/1"],
  "eyA6c2VsZiA6bWVhbkZ1bmN0aW9uLzEgfAoJCXNlbGYuc3RhbmRhcmRpemUobWVhbkZ1bmN0aW9uLzEsIHN0YW5kYXJkRGV2aWF0aW9uLzEpCgl9",
  function (_self, _meanFunction_1) {
    sl.splArityCheck(
      _meanFunction_1,
      1,
      "Function definition: _self, _meanFunction_1",
    );

    return _standardize_3(_self, _meanFunction_1, _standardDeviation_1);
  },
], [
  ["standardize"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdGFuZGFyZGl6ZShtZWFuLzEsIHN0YW5kYXJkRGV2aWF0aW9uLzEpCgl9",
  function (_self) {
    return _standardize_3(_self, _mean_1, _standardDeviation_1);
  },
], [
  ["variance"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc01hdHJpeC5pZiB7CgkJCXNlbGYudHJhbnNwb3NlLmNvbGxlY3QodmFyaWFuY2UvMSkKCQl9IHsKCQkJKChzZWxmIC0gc2VsZi5tZWFuKSBeIDIpLnN1bSAvIChzZWxmLnNpemUgLSAxKQoJCX0KCX0=",
  function (_self) {
    return _if_3(_isMatrix_1(_self), function () {
      return _collect_2(_transpose_1(_self), _variance_1);
    }, function () {
      return _solidus_2(
        _sum_1(_circumflexAccent_2(_hyphenMinus_2(_self, _mean_1(_self)), 2n)),
        _hyphenMinus_2(_size_1(_self), 1n),
      );
    });
  },
]]);
_declareMethodList_3(["List"], "Statistics", [[
  ["gaussianFilter"],
  ["x", "r"],
  "eyA6eCA6ciB8CgkJbGV0IHNpZ21hID0gciAvIDI7CgkJbGV0IGsgPSByLm5lZ2F0ZS50byhyKS5jb2xsZWN0KHNpZ21hLmdhdXNzaWFuS2VybmVsKTsKCQlsZXQgeSA9IGsuY29udm9sdmUoeCk7CgkJeS5yZW1vdmVGaXJzdCEocik7CgkJeS5yZW1vdmVMYXN0IShyKTsKCQl5Cgl9",
  function (_x, _r) {
    let _sigma = _solidus_2(_r, 2n);
    let _k = _collect_2(_to_2(_negate_1(_r), _r), _gaussianKernel_1(_sigma));
    let _y = _convolve_2(_k, _x);
    _removeFirstInPlace_2(_y, _r);
    _removeLastInPlace_2(_y, _r);
    return _y;
  },
], [
  ["geometricMeanFilter"],
  ["x", "r"],
  "eyA6eCA6ciB8CgkJeyA6eSA6aSB8CgkJCXkuZ2VvbWV0cmljTWVhbgoJCX0ubmVpZ2hib3VyaG9vZE1hcCh4LCByKQoJfQ==",
  function (_x, _r) {
    return _neighbourhoodMap_3(
      function (_y, _i) {
        return _geometricMean_1(_y);
      },
      _x,
      _r,
    );
  },
], [
  ["harmonicMeanFilter"],
  ["x", "r"],
  "eyA6eCA6ciB8CgkJeyA6eSA6aSB8CgkJCXkuaGFybW9uaWNNZWFuCgkJfS5uZWlnaGJvdXJob29kTWFwKHgsIHIpCgl9",
  function (_x, _r) {
    return _neighbourhoodMap_3(
      function (_y, _i) {
        return _harmonicMean_1(_y);
      },
      _x,
      _r,
    );
  },
], [
  ["meanFilter"],
  ["x", "r"],
  "eyA6eCA6ciB8CgkJeyA6eSA6aSB8CgkJCXkubWVhbgoJCX0ubmVpZ2hib3VyaG9vZE1hcCh4LCByKQoJfQ==",
  function (_x, _r) {
    return _neighbourhoodMap_3(
      function (_y, _i) {
        return _mean_1(_y);
      },
      _x,
      _r,
    );
  },
], [
  ["meanShiftFilter"],
  ["self", "r", "d"],
  "eyA6c2VsZiA6ciA6ZCB8CgkJeyA6ZWFjaCA6aSB8CgkJCWxldCBhID0gc2VsZltpXTsKCQkJZWFjaC5zZWxlY3QgeyA6YiB8CgkJCQlhLmV1Y2xpZGVhbkRpc3RhbmNlKGIpIDw9IGQKCQkJfS5tZWFuCgkJfS5uZWlnaGJvdXJob29kTWFwKHNlbGYsIHIpCgl9",
  function (_self, _r, _d) {
    return _neighbourhoodMap_3(
      function (_each, _i) {
        let _a = _at_2(_self, _i);
        return _mean_1(_select_2(_each, function (_b) {
          return _lessThanSignEqualsSign_2(_euclideanDistance_2(_a, _b), _d);
        }));
      },
      _self,
      _r,
    );
  },
], [
  ["medianFilter"],
  ["x", "r"],
  "eyA6eCA6ciB8CgkJeyA6eSA6aSB8CgkJCXkubWVkaWFuCgkJfS5uZWlnaGJvdXJob29kTWFwKHgsIHIpCgl9",
  function (_x, _r) {
    return _neighbourhoodMap_3(
      function (_y, _i) {
        return _median_1(_y);
      },
      _x,
      _r,
    );
  },
], [
  ["nadarayaWatsonEstimator"],
  ["i", "x", "y", "h", "k/1"],
  "eyA6aSA6eCA6eSA6aCA6ay8xIHwKCQlsZXQga3ggPSB4LmNvbGxlY3QgeyA6ZWFjaCB8CgkJCSgoaSAtIGVhY2gpIC8gaCkuY29sbGVjdChrLzEpIC8gaAoJCX0udHJhbnNwb3NlOwoJCWxldCB3ID0ga3ggLyBreC5jb2xsZWN0KHN1bS8xKTsKCQl3LmRvdCh5KQoJfQ==",
  function (_i, _x, _y, _h, _k_1) {
    sl.splArityCheck(
      _k_1,
      1,
      "Function definition: _i, _x, _y, _h, _k_1",
    );

    let _kx = _transpose_1(_collect_2(_x, function (_each) {
      return _solidus_2(
        _collect_2(_solidus_2(_hyphenMinus_2(_i, _each), _h), _k_1),
        _h,
      );
    }));
    let _w = _solidus_2(_kx, _collect_2(_kx, _sum_1));
    return _dot_2(_w, _y);
  },
]]);
_declareMethodList_3(["@Number"], "Statistics", [[
  ["harmonicMean"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJMiAvICgoMSAvIHgpICsgKDEgLyB5KSkKCX0=",
  function (_x, _y) {
    return _solidus_2(2n, _plusSign_2(_solidus_2(1n, _x), _solidus_2(1n, _y)));
  },
], [
  ["logarithmicMean"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJKHggPSB5KS5pZiB7CgkJCXgKCQl9IHsKCQkJKHggLSB5KSAvICh4LmxvZyAtIHkubG9nKQoJCX0KCX0=",
  function (_x, _y) {
    return _if_3(_equalsSign_2(_x, _y), function () {
      return _x;
    }, function () {
      return _solidus_2(
        _hyphenMinus_2(_x, _y),
        _hyphenMinus_2(_log_1(_x), _log_1(_y)),
      );
    });
  },
], [
  ["stolarskyMean"],
  ["p", "x", "y"],
  "eyA6cCA6eCA6eSB8CgkJKHggPSB5KS5pZiB7CgkJCXgKCQl9IHsKCQkJbGV0IGEgPSAoeCBeIHApIC0gKHkgXiBwKTsKCQkJbGV0IGIgPSBwICogKHggLSB5KTsKCQkJbGV0IGMgPSAxLjAgLyAocCAtIDEpOwoJCQkoYSAvIGIpIF4gYwoJCX0KCX0=",
  function (_p, _x, _y) {
    return _if_3(_equalsSign_2(_x, _y), function () {
      return _x;
    }, function () {
      let _a = _hyphenMinus_2(
        _circumflexAccent_2(_x, _p),
        _circumflexAccent_2(_y, _p),
      );
      let _b = _asterisk_2(_p, _hyphenMinus_2(_x, _y));
      let _c = _solidus_2(1.0, _hyphenMinus_2(_p, 1n));
      return _circumflexAccent_2(_solidus_2(_a, _b), _c);
    });
  },
]]);
_declareMethodList_3(["System"], "Statistics", [[
  ["nistData"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS5yZXF1aXJlTGlicmFyeUl0ZW0oCgkJCSdOaXN0RW5naW5lZXJpbmdTdGF0aXN0aWNzSGFuZGJvb2tEYXRhJwoJCSkKCX0=",
  function (_self) {
    return _requireLibraryItem_2(
      _self,
      "NistEngineeringStatisticsHandbookData",
    );
  },
], [
  ["nistData"],
  ["self", "name", "columns"],
  "eyA6c2VsZiA6bmFtZSA6Y29sdW1ucyB8CgkJbGV0IGQgPSBzZWxmLm5pc3REYXRhLmF0KG5hbWUpOwoJCShkLmlzVmVjdG9yICYgeyBjb2x1bW5zID0gWzFdIH0pLmlmIHsKCQkJZAoJCX0gewoJCQlkLmlzTWF0cml4LmlmIHsKCQkJCWxldCBoID0gZFsxXTsKCQkJCWxldCBtID0gZC5hbGxCdXRGaXJzdDsKCQkJCShjb2x1bW5zLnNpemUgPSAxKS5pZiB7CgkJCQkJbS5jb2x1bW4oY29sdW1uc1sxXSkKCQkJCX0gewoJCQkJCW0uY29sdW1ucyhjb2x1bW5zKQoJCQkJfQoJCQl9IHsKCQkJCXNlbGYuZXJyb3IoJ25pc3REYXRhOiBpbnZhbGlkIGRhdGEnKQoJCQl9CgkJfQoJfQ==",
  function (_self, _name, _columns) {
    let _d = _at_2(_nistData_1(_self), _name);
    return _if_3(
      _ampersand_2(_isVector_1(_d), function () {
        return _equalsSign_2(_columns, [1n]);
      }),
      function () {
        return _d;
      },
      function () {
        return _if_3(_isMatrix_1(_d), function () {
          let _h = _at_2(_d, 1n);
          let _m = _allButFirst_1(_d);
          return _if_3(_equalsSign_2(_size_1(_columns), 1n), function () {
            return _column_2(_m, _at_2(_columns, 1n));
          }, function () {
            return _columns_2(_m, _columns);
          });
        }, function () {
          return _error_2(_self, "nistData: invalid data");
        });
      },
    );
  },
]]);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "NistEngineeringStatisticsHandbookData"],
      ["category", "Math/Statistics"],
      ["url", "https://rohandrape.net/sw/hsc3-data/data/statistics/nist.json"],
      ["mimeType", "application/json"],
      ["parser", _identity_1],
    ]),
  ),
);
