/*  Requires: Fraction RatioTuning  */

_declareMethodList_3(["Float", "Fraction", "Integer"], "TuningLattice", [[
  ["tuningLatticePrimes"],
  ["self", "includeOctave"],
  "eyA6c2VsZiA6aW5jbHVkZU9jdGF2ZSB8CgkJbGV0IGFuc3dlciA9IFNldChbXSwgPSk7CgkJYW5zd2VyLmluY2x1ZGVBbGwhKHNlbGYubnVtZXJhdG9yLnByaW1lRmFjdG9ycyk7CgkJYW5zd2VyLmluY2x1ZGVBbGwhKHNlbGYuZGVub21pbmF0b3IucHJpbWVGYWN0b3JzKTsKCQlpbmNsdWRlT2N0YXZlLmlmRmFsc2UgewoJCQlhbnN3ZXIud2l0aG91dCEoMikKCQl9OwoJCUxpc3QoYW5zd2VyKS5zb3J0IQoJfQ==",
  sl.annotateFunction(function (_self, _includeOctave) {
    /* Statements */
    let _answer = _Set_2([], _equalsSign_2);
    _includeAllInPlace_2(_answer, _primeFactors_1(_numerator_1(_self)));
    _includeAllInPlace_2(_answer, _primeFactors_1(_denominator_1(_self)));
    _ifFalse_2(
      _includeOctave,
      sl.annotateFunction(function () {
        /* Statements */
        return _withoutInPlace_2(_answer, 2n);
      }, []),
    );
    return _sortInPlace_1(_List_1(_answer));
  }, ["self", "includeOctave"]),
], [
  ["tuningLatticeVector"],
  ["self", "primes"],
  "eyA6c2VsZiA6cHJpbWVzIHwKCQlwcmltZXMuaW5jbHVkZXNBbGwoCgkJCXNlbGYudHVuaW5nTGF0dGljZVByaW1lcyhwcmltZXMuaW5jbHVkZXMoMikpCgkJKS5pZiB7CgkJCWxldCBwZjEgPSBzZWxmLm51bWVyYXRvci5wcmltZUZhY3RvcnM7CgkJCWxldCBwZjIgPSBzZWxmLmRlbm9taW5hdG9yLnByaW1lRmFjdG9ycy5uZWdhdGU7CgkJCWxldCBwZjMgPSBwZjEgKysgcGYyOwoJCQlwcmltZXMuY29sbGVjdCB7IDplYWNoIHwKCQkJCXBmMy5vY2N1cnJlbmNlc09mKGVhY2gpIC0gcGYzLm9jY3VycmVuY2VzT2YoZWFjaC5uZWdhdGUpCgkJCX0KCQl9IHsKCQkJc2VsZi5lcnJvcignRnJhY3Rpb24+PnR1bmluZ0xhdHRpY2VWZWN0b3I6IGluY29tcGxldGUgcHJpbWVzJykKCQl9Cgl9",
  sl.annotateFunction(function (_self, _primes) {
    /* Statements */
    return _if_3(
      _includesAll_2(
        _primes,
        _tuningLatticePrimes_2(_self, _includes_2(_primes, 2n)),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        let _pf1 = _primeFactors_1(_numerator_1(_self));
        let _pf2 = _negate_1(_primeFactors_1(_denominator_1(_self)));
        let _pf3 = _plusSignPlusSign_2(_pf1, _pf2);
        return _collect_2(
          _primes,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _hyphenMinus_2(
              _occurrencesOf_2(_pf3, _each),
              _occurrencesOf_2(_pf3, _negate_1(_each)),
            );
          }, ["each"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(
          _self,
          "Fraction>>tuningLatticeVector: incomplete primes",
        );
      }, []),
    );
  }, ["self", "primes"]),
], [
  ["tuningLatticeVectorString"],
  ["self", "primes"],
  "eyA6c2VsZiA6cHJpbWVzIHwKCQlwcmltZXMuaW5jbHVkZXNBbGwoCgkJCXNlbGYudHVuaW5nTGF0dGljZVByaW1lcyhwcmltZXMuaW5jbHVkZXMoMikpCgkJKS5pZiB7CgkJCXNlbGYudHVuaW5nTGF0dGljZVZlY3RvcihwcmltZXMpLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQllYWNoLmludGVnZXJTdHJpbmcucGFkTGVmdChbMl0sICcgJykKCQkJfS51bndvcmRzCgkJfSB7CgkJCScqJwoJCX0KCX0=",
  sl.annotateFunction(function (_self, _primes) {
    /* Statements */
    return _if_3(
      _includesAll_2(
        _primes,
        _tuningLatticePrimes_2(_self, _includes_2(_primes, 2n)),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _unwords_1(
          _collect_2(
            _tuningLatticeVector_2(_self, _primes),
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _padLeft_3(_integerString_1(_each), [2n], " ");
            }, ["each"]),
          ),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return "*";
      }, []),
    );
  }, ["self", "primes"]),
]]);
_declareMethodList_3(["List"], "TuningLattice", [[
  ["tuningLatticeDistance"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCShzZWxmIC0gYUxpc3QpLmFicy5zdW0KCX0=",
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    return _sum_1(_abs_1(_hyphenMinus_2(_self, _aList)));
  }, ["self", "aList"]),
]]);
_declareMethodList_3(["@Number"], "TuningLattice", [[
  ["gradyTuningLatticeCoordinates"],
  ["m", "n"],
  "eyA6bSA6biB8CgkJWwoJCQk0MEwgMEw7CgkJCTBMIDQwTDsKCQkJMTNMIDExTDsKCQkJLTE0TCAxOEw7CgkJCS04TCA0TDsKCQkJLTVMIDMyTDsKCQkJN0wgMjVMOwoJCQkyMEwgNkwKCQldLmZpcnN0KG4pIC8gNDBMICogbQoJfQ==",
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    return _asterisk_2(
      _solidus_2(
        _first_2([
          [40n, 0n],
          [0n, 40n],
          [13n, 11n],
          [-14n, 18n],
          [-8n, 4n],
          [-5n, 32n],
          [7n, 25n],
          [20n, 6n],
        ], _n),
        40n,
      ),
      _m,
    );
  }, ["m", "n"]),
], [
  ["gradyTuningLatticeCoordinates"],
  ["m"],
  "eyA6bSB8CgkJbS5ncmFkeVR1bmluZ0xhdHRpY2VDb29yZGluYXRlcyg4TCkKCX0=",
  sl.annotateFunction(function (_m) {
    /* Statements */
    return _gradyTuningLatticeCoordinates_2(_m, 8n);
  }, ["m"]),
], [
  ["wilsonTuningLatticeCoordinates"],
  ["m", "n"],
  "eyA6bSA6biB8CgkJWwoJCQkyMEwgMEw7CgkJCTBMIDIwTDsKCQkJNEwgM0w7CgkJCS0zTCA0TDsKCQkJLTFMIDJMCgkJXS5maXJzdChuKSAvIDIwTCAqIG0KCX0=",
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    return _asterisk_2(
      _solidus_2(
        _first_2([[20n, 0n], [0n, 20n], [4n, 3n], [-3n, 4n], [-1n, 2n]], _n),
        20n,
      ),
      _m,
    );
  }, ["m", "n"]),
], [
  ["wilsonTuningLatticeCoordinates"],
  ["m"],
  "eyA6bSB8CgkJbS53aWxzb25UdW5pbmdMYXR0aWNlQ29vcmRpbmF0ZXMoNUwpCgl9",
  sl.annotateFunction(function (_m) {
    /* Statements */
    return _wilsonTuningLatticeCoordinates_2(_m, 5n);
  }, ["m"]),
]]);
_declareMethodList_3(["RatioTuning"], "TuningLattice", [[
  ["tuningLatticeDerivedPrimesVector"],
  ["self", "primes"],
  "eyA6c2VsZiA6cHJpbWVzIHwKCQlsZXQgdXBwZXJMaW1pdCA9IHByaW1lcy5sYXN0OwoJCShzZWxmLnByaW1lTGltaXQgPD0gdXBwZXJMaW1pdCkuaWYgewoJCQlwcmltZXMKCQl9IHsKCQkJbGV0IHR1bmluZ1ByaW1lcyA9IHNlbGYudHVuaW5nTGF0dGljZVByaW1lcyhmYWxzZSk7CgkJCSh0dW5pbmdQcmltZXMuc2l6ZSA8PSBwcmltZXMuc2l6ZSkuaWYgewoJCQkJdHVuaW5nUHJpbWVzCgkJCX0gewoJCQkJbmlsCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _primes) {
    /* Statements */
    let _upperLimit = _last_1(_primes);
    return _if_3(
      _lessThanSignEqualsSign_2(_primeLimit_1(_self), _upperLimit),
      sl.annotateFunction(function () {
        /* Statements */
        return _primes;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _tuningPrimes = _tuningLatticePrimes_2(_self, false);
        return _if_3(
          _lessThanSignEqualsSign_2(_size_1(_tuningPrimes), _size_1(_primes)),
          sl.annotateFunction(function () {
            /* Statements */
            return _tuningPrimes;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return null;
          }, []),
        );
      }, []),
    );
  }, ["self", "primes"]),
], [
  ["tuningLatticeEdges"],
  ["self", "vertexCoordinates"],
  "eyA6c2VsZiA6dmVydGV4Q29vcmRpbmF0ZXMgfAoJCWxldCBpbmRpY2VzID0gc2VsZi5zaXplLmlvdGE7CgkJbGV0IGFuc3dlciA9IFtdOwoJCWluZGljZXMuY29tYmluYXRpb25zQXRBVGltZURvKDIpIHsgOmVhY2ggfAoJCQlsZXQgW2ksIGpdID0gZWFjaDsKCQkJKHZlcnRleENvb3JkaW5hdGVzW2ldLm1hbmhhdHRhbkRpc3RhbmNlKHZlcnRleENvb3JkaW5hdGVzW2pdKSA9IDEpLmlmVHJ1ZSB7CgkJCQlhbnN3ZXIuYWRkIShlYWNoLmNvcHkpCgkJCX0KCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self, _vertexCoordinates) {
    /* Statements */
    let _indices = _iota_1(_size_1(_self));
    let _answer = [];
    _combinationsAtATimeDo_3(
      _indices,
      2n,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_each, 2n);
        let _i = _at_2(__SplVar1, 1n);
        let _j = _at_2(__SplVar1, 2n);
        return _ifTrue_2(
          _equalsSign_2(
            _manhattanDistance_2(
              _at_2(_vertexCoordinates, _i),
              _at_2(_vertexCoordinates, _j),
            ),
            1n,
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _copy_1(_each));
          }, []),
        );
      }, ["each"]),
    );
    return _answer;
  }, ["self", "vertexCoordinates"]),
], [
  ["tuningLatticeGraph"],
  ["self", "primes", "unitVector"],
  "eyA6c2VsZiA6cHJpbWVzIDp1bml0VmVjdG9yIHwKCQlsZXQgZGltZW5zaW9uQ291bnQgPSBwcmltZXMuc2l6ZTsKCQlsZXQgYmFzaXNWZWN0b3IgPSB1bml0VmVjdG9yLmZpcnN0KGRpbWVuc2lvbkNvdW50KTsKCQlsZXQgcHJpbWVzTGlzdCA9IHNlbGYudHVuaW5nTGF0dGljZVZlcnRleENvb3JkaW5hdGVzKHByaW1lcyk7CgkJbGV0IGVkZ2VMaXN0ID0gc2VsZi50dW5pbmdMYXR0aWNlRWRnZXMocHJpbWVzTGlzdCk7CgkJbGV0IGNvb3JkaW5hdGVMaXN0ID0gcHJpbWVzTGlzdC5jb2xsZWN0IHsgOmVhY2ggfAoJCQkoZWFjaCAqIGJhc2lzVmVjdG9yKS5zdW0KCQl9OwoJCWxldCBncmFwaCA9IEdyYXBoKAoJCQlbMUwgLi4gcHJpbWVzTGlzdC5zaXplXSwKCQkJZWRnZUxpc3QKCQkpOwoJCWdyYXBoLnZlcnRleENvb3JkaW5hdGVzIDo9IGNvb3JkaW5hdGVMaXN0OwoJCWdyYXBoCgl9",
  sl.annotateFunction(function (_self, _primes, _unitVector) {
    /* Statements */
    let _dimensionCount = _size_1(_primes);
    let _basisVector = _first_2(_unitVector, _dimensionCount);
    let _primesList = _tuningLatticeVertexCoordinates_2(_self, _primes);
    let _edgeList = _tuningLatticeEdges_2(_self, _primesList);
    let _coordinateList = _collect_2(
      _primesList,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _sum_1(_asterisk_2(_each, _basisVector));
      }, ["each"]),
    );
    let _graph = _Graph_2(_listRange_2(1n, _size_1(_primesList)), _edgeList);
    _vertexCoordinatesMutateInPlace_2(_graph, _coordinateList);
    return _graph;
  }, ["self", "primes", "unitVector"]),
], [
  ["tuningLatticeGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50dW5pbmdMYXR0aWNlR3JhcGgoCgkJCXNlbGYudHVuaW5nTGF0dGljZURlcml2ZWRQcmltZXNWZWN0b3IoCgkJCQlbM0wgNUwgN0wgMTFMIDEzTCAxN0wgMTlMIDIzTF0KCQkJKSwKCQkJMS4wLmdyYWR5VHVuaW5nTGF0dGljZUNvb3JkaW5hdGVzCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _tuningLatticeGraph_3(
      _self,
      _tuningLatticeDerivedPrimesVector_2(_self, [
        3n,
        5n,
        7n,
        11n,
        13n,
        17n,
        19n,
        23n,
      ]),
      _gradyTuningLatticeCoordinates_1(1.0),
    );
  }, ["self"]),
], [
  ["tuningLatticePrimes"],
  ["self", "includeOctave"],
  "eyA6c2VsZiA6aW5jbHVkZU9jdGF2ZSB8CgkJbGV0IHAgPSBTZXQoW10sID0pOwoJCXNlbGYucmF0aW9zLmRvIHsgOmVhY2ggfAoJCQlwLmluY2x1ZGVBbGwhKAoJCQkJZWFjaC50dW5pbmdMYXR0aWNlUHJpbWVzKAoJCQkJCWluY2x1ZGVPY3RhdmUKCQkJCSkKCQkJKQoJCX07CgkJTGlzdChwKS5zb3J0Cgl9",
  sl.annotateFunction(function (_self, _includeOctave) {
    /* Statements */
    let _p = _Set_2([], _equalsSign_2);
    _do_2(
      _ratios_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _includeAllInPlace_2(
          _p,
          _tuningLatticePrimes_2(_each, _includeOctave),
        );
      }, ["each"]),
    );
    return _sort_1(_List_1(_p));
  }, ["self", "includeOctave"]),
], [
  ["tuningLatticeVertexCoordinates"],
  ["self", "primes"],
  "eyA6c2VsZiA6cHJpbWVzIHwKCQlzZWxmLnJhdGlvcy5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLnR1bmluZ0xhdHRpY2VWZWN0b3IocHJpbWVzKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _primes) {
    /* Statements */
    return _collect_2(
      _ratios_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _tuningLatticeVector_2(_each, _primes);
      }, ["each"]),
    );
  }, ["self", "primes"]),
]]);
