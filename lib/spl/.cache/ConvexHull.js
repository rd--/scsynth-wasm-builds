_declareMethodList_3(["List"], "ConvexHull", [[
  ["grahamScan"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGggPSBbXTsKCQlsZXQgcDAgPSBzZWxmLm1pbkJ5KHByZWNlZGVzLzIpOwoJCWxldCBwID0gc2VsZi53aXRoSW5kZXhDb2xsZWN0IHsgOmVhY2ggOmkgfAoJCQlsZXQgW2QsIGFdID0gKHAwIC0gZWFjaCkudG9Qb2xhckNvb3JkaW5hdGVzOwoJCQkoYSA8IDApLmlmVHJ1ZSB7CgkJCQlhIDo9IGEgKyAyLnBpCgkJCX07CgkJCVtlYWNoLCBhLCBkLCBpXQoJCX0uc29ydEJ5ISB7IDp1IDp2IHwKCQkJKHVbMl0gPSB2WzJdKS5pZiB7CgkJCQl1WzNdIDwgdlszXQoJCQl9IHsKCQkJCXVbMl0gPCB2WzJdCgkJCX0KCQl9OwoJCXAucmVtb3ZlQXRBbGwhKAoJCQkyLnRvKHAuc2l6ZSAtIDEpLnNlbGVjdCB7IDppIHwKCQkJCXBbaV1bMl0gPSBwW2kgKyAxXVsyXQoJCQl9CgkJKTsKCQkxLnRvRG8ocC5zaXplKSB7IDppIHwKCQkJbGV0IHggPSBwW2ldOwoJCQkoaC5zaXplIDwgMykuaWYgewoJCQkJaC5hZGRMYXN0ISh4KQoJCQl9IHsKCQkJCXsKCQkJCQkoaC5zaXplID4gMSkgJiB7CgkJCQkJCVsKCQkJCQkJCWhbaC5zaXplIC0gMV1bMV0sCgkJCQkJCQloW2guc2l6ZV1bMV0sCgkJCQkJCQl4WzFdCgkJCQkJCV0uc2hvZWxhY2VGb3JtdWxhIDwgMAoJCQkJCX0KCQkJCX0ud2hpbGVUcnVlIHsKCQkJCQloLnJlbW92ZUxhc3QhCgkJCQl9OwoJCQkJaC5hZGRMYXN0ISh4KQoJCQl9CgkJfTsKCQloLmNvbGxlY3QoZm91cnRoLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _h = [];
    let _p0 = _minBy_2(_self, _precedes_2);
    let _p = _sortByInPlace_2(
      _withIndexCollect_2(
        _self,
        sl.annotateFunction(function (_each, _i) {
          /* Statements */
          let __SplVar1 = _assertIsOfSize_2(
            _toPolarCoordinates_1(_hyphenMinus_2(_p0, _each)),
            2n,
          );
          let _d = _at_2(__SplVar1, 1n);
          let _a = _at_2(__SplVar1, 2n);
          _ifTrue_2(
            _lessThanSign_2(_a, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _a = _plusSign_2(_a, _pi_1(2n));
            }, []),
          );
          return [_each, _a, _d, _i];
        }, ["each", "i"]),
      ),
      sl.annotateFunction(function (_u, _v) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_at_2(_u, 2n), _at_2(_v, 2n)),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(_at_2(_u, 3n), _at_2(_v, 3n));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(_at_2(_u, 2n), _at_2(_v, 2n));
          }, []),
        );
      }, ["u", "v"]),
    );
    _removeAtAllInPlace_2(
      _p,
      _select_2(
        _to_2(2n, _hyphenMinus_2(_size_1(_p), 1n)),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _equalsSign_2(
            _at_2(_at_2(_p, _i), 2n),
            _at_2(_at_2(_p, _plusSign_2(_i, 1n)), 2n),
          );
        }, ["i"]),
      ),
    );
    _toDo_3(
      1n,
      _size_1(_p),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _x = _at_2(_p, _i);
        return _if_3(
          _lessThanSign_2(_size_1(_h), 3n),
          sl.annotateFunction(function () {
            /* Statements */
            return _addLastInPlace_2(_h, _x);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _ampersand_2(
                  _greaterThanSign_2(_size_1(_h), 1n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _lessThanSign_2(
                      _shoelaceFormula_1([
                        _at_2(_at_2(_h, _hyphenMinus_2(_size_1(_h), 1n)), 1n),
                        _at_2(_at_2(_h, _size_1(_h)), 1n),
                        _at_2(_x, 1n),
                      ]),
                      0n,
                    );
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _removeLastInPlace_1(_h);
              }, []),
            );
            return _addLastInPlace_2(_h, _x);
          }, []),
        );
      }, ["i"]),
    );
    return _collect_2(_h, _fourth_1);
  }, ["self"]),
]]);
