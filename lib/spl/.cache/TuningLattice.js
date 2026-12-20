/*  Requires: Fraction RatioTuning  */

_declareMethodList_3(["Float", "Fraction", "Integer"], "TuningLattice", [[
  ["tuningLatticePrimes"],
  ["self", "includeOctave"],
  "eyA6c2VsZiA6aW5jbHVkZU9jdGF2ZSB8CgkJbGV0IGFuc3dlciA9IFNldChbXSwgPSk7CgkJYW5zd2VyLmluY2x1ZGVBbGwhKHNlbGYubnVtZXJhdG9yLnByaW1lRmFjdG9ycyk7CgkJYW5zd2VyLmluY2x1ZGVBbGwhKHNlbGYuZGVub21pbmF0b3IucHJpbWVGYWN0b3JzKTsKCQlpbmNsdWRlT2N0YXZlLmlmRmFsc2UgewoJCQlhbnN3ZXIud2l0aG91dCEoMikKCQl9OwoJCUxpc3QoYW5zd2VyKS5zb3J0IQoJfQ==",
  function (_self, _includeOctave) {
    let _answer = _Set_2([], _equalsSign_2);
    _includeAllInPlace_2(_answer, _primeFactors_1(_numerator_1(_self)));
    _includeAllInPlace_2(_answer, _primeFactors_1(_denominator_1(_self)));
    _ifFalse_2(_includeOctave, function () {
      return _withoutInPlace_2(_answer, 2n);
    });
    return _sortInPlace_1(_List_1(_answer));
  },
], [
  ["tuningLatticeVector"],
  ["self", "primes"],
  "eyA6c2VsZiA6cHJpbWVzIHwKCQlwcmltZXMuaW5jbHVkZXNBbGwoCgkJCXNlbGYudHVuaW5nTGF0dGljZVByaW1lcyhwcmltZXMuaW5jbHVkZXMoMikpCgkJKS5pZiB7CgkJCWxldCBwZjEgPSBzZWxmLm51bWVyYXRvci5wcmltZUZhY3RvcnM7CgkJCWxldCBwZjIgPSBzZWxmLmRlbm9taW5hdG9yLnByaW1lRmFjdG9ycy5uZWdhdGU7CgkJCWxldCBwZjMgPSBwZjEgKysgcGYyOwoJCQlwcmltZXMuY29sbGVjdCB7IDplYWNoIHwKCQkJCXBmMy5vY2N1cnJlbmNlc09mKGVhY2gpIC0gcGYzLm9jY3VycmVuY2VzT2YoZWFjaC5uZWdhdGUpCgkJCX0KCQl9IHsKCQkJc2VsZi5lcnJvcignRnJhY3Rpb24+PnR1bmluZ0xhdHRpY2VWZWN0b3I6IGluY29tcGxldGUgcHJpbWVzJykKCQl9Cgl9",
  function (_self, _primes) {
    return _if_3(
      _includesAll_2(
        _primes,
        _tuningLatticePrimes_2(_self, _includes_2(_primes, 2n)),
      ),
      function () {
        let _pf1 = _primeFactors_1(_numerator_1(_self));
        let _pf2 = _negate_1(_primeFactors_1(_denominator_1(_self)));
        let _pf3 = _plusSignPlusSign_2(_pf1, _pf2);
        return _collect_2(_primes, function (_each) {
          return _hyphenMinus_2(
            _occurrencesOf_2(_pf3, _each),
            _occurrencesOf_2(_pf3, _negate_1(_each)),
          );
        });
      },
      function () {
        return _error_2(
          _self,
          "Fraction>>tuningLatticeVector: incomplete primes",
        );
      },
    );
  },
], [
  ["tuningLatticeVectorString"],
  ["self", "primes"],
  "eyA6c2VsZiA6cHJpbWVzIHwKCQlwcmltZXMuaW5jbHVkZXNBbGwoCgkJCXNlbGYudHVuaW5nTGF0dGljZVByaW1lcyhwcmltZXMuaW5jbHVkZXMoMikpCgkJKS5pZiB7CgkJCXNlbGYudHVuaW5nTGF0dGljZVZlY3RvcihwcmltZXMpLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQllYWNoLmludGVnZXJTdHJpbmcucGFkTGVmdChbMl0sICcgJykKCQkJfS51bndvcmRzCgkJfSB7CgkJCScqJwoJCX0KCX0=",
  function (_self, _primes) {
    return _if_3(
      _includesAll_2(
        _primes,
        _tuningLatticePrimes_2(_self, _includes_2(_primes, 2n)),
      ),
      function () {
        return _unwords_1(
          _collect_2(_tuningLatticeVector_2(_self, _primes), function (_each) {
            return _padLeft_3(_integerString_1(_each), [2n], " ");
          }),
        );
      },
      function () {
        return "*";
      },
    );
  },
]]);
_declareMethodList_3(["List"], "TuningLattice", [[
  ["tuningLatticeDistance"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCShzZWxmIC0gYUxpc3QpLmFicy5zdW0KCX0=",
  function (_self, _aList) {
    return _sum_1(_abs_1(_hyphenMinus_2(_self, _aList)));
  },
]]);
_declareMethodList_3(["@Number"], "TuningLattice", [[
  ["gradyTuningLatticeCoordinates"],
  ["m", "n"],
  "eyA6bSA6biB8CgkJWwoJCQk0MEwgMEw7CgkJCTBMIDQwTDsKCQkJMTNMIDExTDsKCQkJLTE0TCAxOEw7CgkJCS04TCA0TDsKCQkJLTVMIDMyTDsKCQkJN0wgMjVMOwoJCQkyMEwgNkwKCQldLmZpcnN0KG4pIC8gNDBMICogbQoJfQ==",
  function (_m, _n) {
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
  },
], [
  ["gradyTuningLatticeCoordinates"],
  ["m"],
  "eyA6bSB8CgkJbS5ncmFkeVR1bmluZ0xhdHRpY2VDb29yZGluYXRlcyg4TCkKCX0=",
  function (_m) {
    return _gradyTuningLatticeCoordinates_2(_m, 8n);
  },
], [
  ["wilsonTuningLatticeCoordinates"],
  ["m", "n"],
  "eyA6bSA6biB8CgkJWwoJCQkyMEwgMEw7CgkJCTBMIDIwTDsKCQkJNEwgM0w7CgkJCS0zTCA0TDsKCQkJLTFMIDJMCgkJXS5maXJzdChuKSAvIDIwTCAqIG0KCX0=",
  function (_m, _n) {
    return _asterisk_2(
      _solidus_2(
        _first_2([[20n, 0n], [0n, 20n], [4n, 3n], [-3n, 4n], [-1n, 2n]], _n),
        20n,
      ),
      _m,
    );
  },
], [
  ["wilsonTuningLatticeCoordinates"],
  ["m"],
  "eyA6bSB8CgkJbS53aWxzb25UdW5pbmdMYXR0aWNlQ29vcmRpbmF0ZXMoNUwpCgl9",
  function (_m) {
    return _wilsonTuningLatticeCoordinates_2(_m, 5n);
  },
]]);
_declareMethodList_3(["RatioTuning"], "TuningLattice", [[
  ["tuningLatticeDerivedPrimesVector"],
  ["self", "primes"],
  "eyA6c2VsZiA6cHJpbWVzIHwKCQlsZXQgdXBwZXJMaW1pdCA9IHByaW1lcy5sYXN0OwoJCShzZWxmLnByaW1lTGltaXQgPD0gdXBwZXJMaW1pdCkuaWYgewoJCQlwcmltZXMKCQl9IHsKCQkJbGV0IHR1bmluZ1ByaW1lcyA9IHNlbGYudHVuaW5nTGF0dGljZVByaW1lcyhmYWxzZSk7CgkJCSh0dW5pbmdQcmltZXMuc2l6ZSA8PSBwcmltZXMuc2l6ZSkuaWYgewoJCQkJdHVuaW5nUHJpbWVzCgkJCX0gewoJCQkJbmlsCgkJCX0KCQl9Cgl9",
  function (_self, _primes) {
    let _upperLimit = _last_1(_primes);
    return _if_3(
      _lessThanSignEqualsSign_2(_primeLimit_1(_self), _upperLimit),
      function () {
        return _primes;
      },
      function () {
        let _tuningPrimes = _tuningLatticePrimes_2(_self, false);
        return _if_3(
          _lessThanSignEqualsSign_2(_size_1(_tuningPrimes), _size_1(_primes)),
          function () {
            return _tuningPrimes;
          },
          function () {
            return null;
          },
        );
      },
    );
  },
], [
  ["tuningLatticeEdges"],
  ["self", "vertexCoordinates"],
  "eyA6c2VsZiA6dmVydGV4Q29vcmRpbmF0ZXMgfAoJCWxldCBpbmRpY2VzID0gc2VsZi5zaXplLmlvdGE7CgkJbGV0IGFuc3dlciA9IFtdOwoJCWluZGljZXMuY29tYmluYXRpb25zQXRBVGltZURvKDIpIHsgOmVhY2ggfAoJCQlsZXQgW2ksIGpdID0gZWFjaDsKCQkJKHZlcnRleENvb3JkaW5hdGVzW2ldLm1hbmhhdHRhbkRpc3RhbmNlKHZlcnRleENvb3JkaW5hdGVzW2pdKSA9IDEpLmlmVHJ1ZSB7CgkJCQlhbnN3ZXIuYWRkIShlYWNoLmNvcHkpCgkJCX0KCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_self, _vertexCoordinates) {
    let _indices = _iota_1(_size_1(_self));
    let _answer = [];
    _combinationsAtATimeDo_3(_indices, 2n, function (_each) {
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
        function () {
          return _addInPlace_2(_answer, _copy_1(_each));
        },
      );
    });
    return _answer;
  },
], [
  ["tuningLatticeGraph"],
  ["self", "primes", "unitVector"],
  "eyA6c2VsZiA6cHJpbWVzIDp1bml0VmVjdG9yIHwKCQlsZXQgZGltZW5zaW9uQ291bnQgPSBwcmltZXMuc2l6ZTsKCQlsZXQgYmFzaXNWZWN0b3IgPSB1bml0VmVjdG9yLmZpcnN0KGRpbWVuc2lvbkNvdW50KTsKCQlsZXQgcHJpbWVzTGlzdCA9IHNlbGYudHVuaW5nTGF0dGljZVZlcnRleENvb3JkaW5hdGVzKHByaW1lcyk7CgkJbGV0IGVkZ2VMaXN0ID0gc2VsZi50dW5pbmdMYXR0aWNlRWRnZXMocHJpbWVzTGlzdCk7CgkJbGV0IGNvb3JkaW5hdGVMaXN0ID0gcHJpbWVzTGlzdC5jb2xsZWN0IHsgOmVhY2ggfAoJCQkoZWFjaCAqIGJhc2lzVmVjdG9yKS5zdW0KCQl9OwoJCWxldCBncmFwaCA9IEdyYXBoKAoJCQlbMUwgLi4gcHJpbWVzTGlzdC5zaXplXSwKCQkJZWRnZUxpc3QKCQkpOwoJCWdyYXBoLnZlcnRleENvb3JkaW5hdGVzIDo9IGNvb3JkaW5hdGVMaXN0OwoJCWdyYXBoCgl9",
  function (_self, _primes, _unitVector) {
    let _dimensionCount = _size_1(_primes);
    let _basisVector = _first_2(_unitVector, _dimensionCount);
    let _primesList = _tuningLatticeVertexCoordinates_2(_self, _primes);
    let _edgeList = _tuningLatticeEdges_2(_self, _primesList);
    let _coordinateList = _collect_2(_primesList, function (_each) {
      return _sum_1(_asterisk_2(_each, _basisVector));
    });
    let _graph = _Graph_2(_listRange_2(1n, _size_1(_primesList)), _edgeList);
    _vertexCoordinatesMutateInPlace_2(_graph, _coordinateList);
    return _graph;
  },
], [
  ["tuningLatticeGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50dW5pbmdMYXR0aWNlR3JhcGgoCgkJCXNlbGYudHVuaW5nTGF0dGljZURlcml2ZWRQcmltZXNWZWN0b3IoCgkJCQlbM0wgNUwgN0wgMTFMIDEzTCAxN0wgMTlMIDIzTF0KCQkJKSwKCQkJMS4wLmdyYWR5VHVuaW5nTGF0dGljZUNvb3JkaW5hdGVzCgkJKQoJfQ==",
  function (_self) {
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
  },
], [
  ["tuningLatticePrimes"],
  ["self", "includeOctave"],
  "eyA6c2VsZiA6aW5jbHVkZU9jdGF2ZSB8CgkJbGV0IHAgPSBTZXQoW10sID0pOwoJCXNlbGYucmF0aW9zLmRvIHsgOmVhY2ggfAoJCQlwLmluY2x1ZGVBbGwhKAoJCQkJZWFjaC50dW5pbmdMYXR0aWNlUHJpbWVzKAoJCQkJCWluY2x1ZGVPY3RhdmUKCQkJCSkKCQkJKQoJCX07CgkJTGlzdChwKS5zb3J0Cgl9",
  function (_self, _includeOctave) {
    let _p = _Set_2([], _equalsSign_2);
    _do_2(_ratios_1(_self), function (_each) {
      return _includeAllInPlace_2(
        _p,
        _tuningLatticePrimes_2(_each, _includeOctave),
      );
    });
    return _sort_1(_List_1(_p));
  },
], [
  ["tuningLatticeVertexCoordinates"],
  ["self", "primes"],
  "eyA6c2VsZiA6cHJpbWVzIHwKCQlzZWxmLnJhdGlvcy5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLnR1bmluZ0xhdHRpY2VWZWN0b3IocHJpbWVzKQoJCX0KCX0=",
  function (_self, _primes) {
    return _collect_2(_ratios_1(_self), function (_each) {
      return _tuningLatticeVector_2(_each, _primes);
    });
  },
]]);
