/*  Requires: Fraction RatioTuning  */

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TuningLattice",
  "tuningLatticePrimes",
  ["self", "includeOctave"],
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
  "{ :self :includeOctave |\n\t\tlet answer = Set([], =);\n\t\tanswer.includeAll!(self.numerator.primeFactors);\n\t\tanswer.includeAll!(self.denominator.primeFactors);\n\t\tincludeOctave.ifFalse {\n\t\t\tanswer.without!(2)\n\t\t};\n\t\tList(answer).sort!\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "TuningLattice",
  "tuningLatticePrimes",
  ["self", "includeOctave"],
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
  "{ :self :includeOctave |\n\t\tlet answer = Set([], =);\n\t\tanswer.includeAll!(self.numerator.primeFactors);\n\t\tanswer.includeAll!(self.denominator.primeFactors);\n\t\tincludeOctave.ifFalse {\n\t\t\tanswer.without!(2)\n\t\t};\n\t\tList(answer).sort!\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "TuningLattice",
  "tuningLatticePrimes",
  ["self", "includeOctave"],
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
  "{ :self :includeOctave |\n\t\tlet answer = Set([], =);\n\t\tanswer.includeAll!(self.numerator.primeFactors);\n\t\tanswer.includeAll!(self.denominator.primeFactors);\n\t\tincludeOctave.ifFalse {\n\t\t\tanswer.without!(2)\n\t\t};\n\t\tList(answer).sort!\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TuningLattice",
  "tuningLatticeVector",
  ["self", "primes"],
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
  "{ :self :primes |\n\t\tprimes.includesAll(\n\t\t\tself.tuningLatticePrimes(primes.includes(2))\n\t\t).if {\n\t\t\tlet pf1 = self.numerator.primeFactors;\n\t\t\tlet pf2 = self.denominator.primeFactors.negate;\n\t\t\tlet pf3 = pf1 ++ pf2;\n\t\t\tprimes.collect { :each |\n\t\t\t\tpf3.occurrencesOf(each) - pf3.occurrencesOf(each.negate)\n\t\t\t}\n\t\t} {\n\t\t\tself.error('Fraction>>tuningLatticeVector: incomplete primes')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "TuningLattice",
  "tuningLatticeVector",
  ["self", "primes"],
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
  "{ :self :primes |\n\t\tprimes.includesAll(\n\t\t\tself.tuningLatticePrimes(primes.includes(2))\n\t\t).if {\n\t\t\tlet pf1 = self.numerator.primeFactors;\n\t\t\tlet pf2 = self.denominator.primeFactors.negate;\n\t\t\tlet pf3 = pf1 ++ pf2;\n\t\t\tprimes.collect { :each |\n\t\t\t\tpf3.occurrencesOf(each) - pf3.occurrencesOf(each.negate)\n\t\t\t}\n\t\t} {\n\t\t\tself.error('Fraction>>tuningLatticeVector: incomplete primes')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "TuningLattice",
  "tuningLatticeVector",
  ["self", "primes"],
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
  "{ :self :primes |\n\t\tprimes.includesAll(\n\t\t\tself.tuningLatticePrimes(primes.includes(2))\n\t\t).if {\n\t\t\tlet pf1 = self.numerator.primeFactors;\n\t\t\tlet pf2 = self.denominator.primeFactors.negate;\n\t\t\tlet pf3 = pf1 ++ pf2;\n\t\t\tprimes.collect { :each |\n\t\t\t\tpf3.occurrencesOf(each) - pf3.occurrencesOf(each.negate)\n\t\t\t}\n\t\t} {\n\t\t\tself.error('Fraction>>tuningLatticeVector: incomplete primes')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TuningLattice",
  "tuningLatticeVectorString",
  ["self", "primes"],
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
  "{ :self :primes |\n\t\tprimes.includesAll(\n\t\t\tself.tuningLatticePrimes(primes.includes(2))\n\t\t).if {\n\t\t\tself.tuningLatticeVector(primes).collect { :each |\n\t\t\t\teach.integerString.padLeft([2], ' ')\n\t\t\t}.unwords\n\t\t} {\n\t\t\t'*'\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "TuningLattice",
  "tuningLatticeVectorString",
  ["self", "primes"],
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
  "{ :self :primes |\n\t\tprimes.includesAll(\n\t\t\tself.tuningLatticePrimes(primes.includes(2))\n\t\t).if {\n\t\t\tself.tuningLatticeVector(primes).collect { :each |\n\t\t\t\teach.integerString.padLeft([2], ' ')\n\t\t\t}.unwords\n\t\t} {\n\t\t\t'*'\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "TuningLattice",
  "tuningLatticeVectorString",
  ["self", "primes"],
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
  "{ :self :primes |\n\t\tprimes.includesAll(\n\t\t\tself.tuningLatticePrimes(primes.includes(2))\n\t\t).if {\n\t\t\tself.tuningLatticeVector(primes).collect { :each |\n\t\t\t\teach.integerString.padLeft([2], ' ')\n\t\t\t}.unwords\n\t\t} {\n\t\t\t'*'\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "TuningLattice",
  "tuningLatticeDistance",
  ["self", "aList"],
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    return _sum_1(_abs_1(_hyphenMinus_2(_self, _aList)));
  }, ["self", "aList"]),
  "{ :self :aList |\n\t\t(self - aList).abs.sum\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TuningLattice",
  "gradyTuningLatticeCoordinates",
  ["m", "n"],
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
  "{ :m :n |\n\t\t[\n\t\t\t40L 0L;\n\t\t\t0L 40L;\n\t\t\t13L 11L;\n\t\t\t-14L 18L;\n\t\t\t-8L 4L;\n\t\t\t-5L 32L;\n\t\t\t7L 25L;\n\t\t\t20L 6L\n\t\t].first(n) / 40L * m\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "TuningLattice",
  "gradyTuningLatticeCoordinates",
  ["m", "n"],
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
  "{ :m :n |\n\t\t[\n\t\t\t40L 0L;\n\t\t\t0L 40L;\n\t\t\t13L 11L;\n\t\t\t-14L 18L;\n\t\t\t-8L 4L;\n\t\t\t-5L 32L;\n\t\t\t7L 25L;\n\t\t\t20L 6L\n\t\t].first(n) / 40L * m\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TuningLattice",
  "gradyTuningLatticeCoordinates",
  ["m"],
  sl.annotateFunction(function (_m) {
    /* Statements */
    return _gradyTuningLatticeCoordinates_2(_m, 8n);
  }, ["m"]),
  "{ :m |\n\t\tm.gradyTuningLatticeCoordinates(8L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "TuningLattice",
  "gradyTuningLatticeCoordinates",
  ["m"],
  sl.annotateFunction(function (_m) {
    /* Statements */
    return _gradyTuningLatticeCoordinates_2(_m, 8n);
  }, ["m"]),
  "{ :m |\n\t\tm.gradyTuningLatticeCoordinates(8L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TuningLattice",
  "wilsonTuningLatticeCoordinates",
  ["m", "n"],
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
  "{ :m :n |\n\t\t[\n\t\t\t20L 0L;\n\t\t\t0L 20L;\n\t\t\t4L 3L;\n\t\t\t-3L 4L;\n\t\t\t-1L 2L\n\t\t].first(n) / 20L * m\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "TuningLattice",
  "wilsonTuningLatticeCoordinates",
  ["m", "n"],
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
  "{ :m :n |\n\t\t[\n\t\t\t20L 0L;\n\t\t\t0L 20L;\n\t\t\t4L 3L;\n\t\t\t-3L 4L;\n\t\t\t-1L 2L\n\t\t].first(n) / 20L * m\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TuningLattice",
  "wilsonTuningLatticeCoordinates",
  ["m"],
  sl.annotateFunction(function (_m) {
    /* Statements */
    return _wilsonTuningLatticeCoordinates_2(_m, 5n);
  }, ["m"]),
  "{ :m |\n\t\tm.wilsonTuningLatticeCoordinates(5L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "TuningLattice",
  "wilsonTuningLatticeCoordinates",
  ["m"],
  sl.annotateFunction(function (_m) {
    /* Statements */
    return _wilsonTuningLatticeCoordinates_2(_m, 5n);
  }, ["m"]),
  "{ :m |\n\t\tm.wilsonTuningLatticeCoordinates(5L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "RatioTuning",
  "TuningLattice",
  "tuningLatticeDerivedPrimesVector",
  ["self", "primes"],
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
  "{ :self :primes |\n\t\tlet upperLimit = primes.last;\n\t\t(self.primeLimit <= upperLimit).if {\n\t\t\tprimes\n\t\t} {\n\t\t\tlet tuningPrimes = self.tuningLatticePrimes(false);\n\t\t\t(tuningPrimes.size <= primes.size).if {\n\t\t\t\ttuningPrimes\n\t\t\t} {\n\t\t\t\tnil\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "RatioTuning",
  "TuningLattice",
  "tuningLatticeEdges",
  ["self", "vertexCoordinates"],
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
  "{ :self :vertexCoordinates |\n\t\tlet indices = self.size.iota;\n\t\tlet answer = [];\n\t\tindices.combinationsAtATimeDo(2) { :each |\n\t\t\tlet [i, j] = each;\n\t\t\t(vertexCoordinates[i].manhattanDistance(vertexCoordinates[j]) = 1).ifTrue {\n\t\t\t\tanswer.add!(each.copy)\n\t\t\t}\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "RatioTuning",
  "TuningLattice",
  "tuningLatticeGraph",
  ["self", "primes", "unitVector"],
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
  "{ :self :primes :unitVector |\n\t\tlet dimensionCount = primes.size;\n\t\tlet basisVector = unitVector.first(dimensionCount);\n\t\tlet primesList = self.tuningLatticeVertexCoordinates(primes);\n\t\tlet edgeList = self.tuningLatticeEdges(primesList);\n\t\tlet coordinateList = primesList.collect { :each |\n\t\t\t(each * basisVector).sum\n\t\t};\n\t\tlet graph = Graph(\n\t\t\t[1L .. primesList.size],\n\t\t\tedgeList\n\t\t);\n\t\tgraph.vertexCoordinates := coordinateList;\n\t\tgraph\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "RatioTuning",
  "TuningLattice",
  "tuningLatticeGraph",
  ["self"],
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
  "{ :self |\n\t\tself.tuningLatticeGraph(\n\t\t\tself.tuningLatticeDerivedPrimesVector(\n\t\t\t\t[3L 5L 7L 11L 13L 17L 19L 23L]\n\t\t\t),\n\t\t\t1.0.gradyTuningLatticeCoordinates\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "RatioTuning",
  "TuningLattice",
  "tuningLatticePrimes",
  ["self", "includeOctave"],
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
  "{ :self :includeOctave |\n\t\tlet p = Set([], =);\n\t\tself.ratios.do { :each |\n\t\t\tp.includeAll!(\n\t\t\t\teach.tuningLatticePrimes(\n\t\t\t\t\tincludeOctave\n\t\t\t\t)\n\t\t\t)\n\t\t};\n\t\tList(p).sort\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "RatioTuning",
  "TuningLattice",
  "tuningLatticeVertexCoordinates",
  ["self", "primes"],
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
  "{ :self :primes |\n\t\tself.ratios.collect { :each |\n\t\t\teach.tuningLatticeVector(primes)\n\t\t}\n\t}",
);
