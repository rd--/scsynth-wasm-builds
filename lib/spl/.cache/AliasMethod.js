sl.addType(
  false,
  "AliasMethod",
  "AliasMethod",
  ["@Object", "@Store", "@Equal", "@Iterator"],
  ["alias", "probability"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "AliasMethod",
);

sl.copyTraitMethodsToType(
  "@Store",
  "AliasMethod",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "AliasMethod",
);

sl.copyTraitMethodsToType(
  "@Iterator",
  "AliasMethod",
);

sl.addMethodToExistingType(
  "AliasMethod",
  "AliasMethod",
  "next",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _nextRandom_2(_self, _system);
  }, ["self"]),
  "{ :self |\n\t\tself.nextRandom(system)\n\t}",
);

sl.addMethodToExistingType(
  "AliasMethod",
  "AliasMethod",
  "nextRandom",
  ["self", "r"],
  sl.annotateFunction(function (_self, _r) {
    /* Statements */
    let _column = _nextRandomSmallInteger_3(
      _r,
      1n,
      _size_1(_probability_1(_self)),
    );
    let _coinToss = _lessThanSign_2(
      _nextRandomFloat_1(_r),
      _at_2(_probability_1(_self), _column),
    );
    return _if_3(
      _coinToss,
      sl.annotateFunction(function () {
        /* Statements */
        return _column;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(_alias_1(_self), _column);
      }, []),
    );
  }, ["self", "r"]),
  "{ :self :r |\n\t\tlet column = r.nextRandomSmallInteger(1, self.probability.size);\n\t\tlet coinToss = r.nextRandomFloat < self.probability[column];\n\t\tcoinToss.if {\n\t\t\tcolumn\n\t\t} {\n\t\t\tself.alias[column]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "AliasMethod",
  "AliasMethod",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _probabilities = _copy_1(_self);
    let _count = _size_1(_probabilities);
    let _probability = _List_2(_count, null);
    let _alias = _List_2(_count, null);
    let _average = _solidus_2(1.0, _count);
    let _small = [];
    let _large = [];
    _toDo_3(
      1n,
      _count,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _if_3(
          _greaterThanSignEqualsSign_2(_at_2(_probabilities, _i), _average),
          sl.annotateFunction(function () {
            /* Statements */
            return _addLastInPlace_2(_large, _i);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _addLastInPlace_2(_small, _i);
          }, []),
        );
      }, ["i"]),
    );
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _verticalLine_2(
          _isEmpty_1(_small),
          sl.annotateFunction(function () {
            /* Statements */
            return _isEmpty_1(_large);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _less = _removeLastInPlace_1(_small);
        let _more = _removeLastInPlace_1(_large);
        _putInPlace_3(
          _probability,
          _less,
          _asterisk_2(_at_2(_probabilities, _less), _count),
        );
        _putInPlace_3(_alias, _less, _more);
        _putInPlace_3(
          _probabilities,
          _more,
          _hyphenMinus_2(
            _plusSign_2(
              _at_2(_probabilities, _more),
              _at_2(_probabilities, _less),
            ),
            _average,
          ),
        );
        return _if_3(
          _greaterThanSignEqualsSign_2(_at_2(_probabilities, _more), _average),
          sl.annotateFunction(function () {
            /* Statements */
            return _addLastInPlace_2(_large, _more);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _addLastInPlace_2(_small, _more);
          }, []),
        );
      }, []),
    );
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _isEmpty_1(_small);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _putInPlace_3(_probability, _removeLastInPlace_1(_small), 1.0);
      }, []),
    );
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _isEmpty_1(_large);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _putInPlace_3(_probability, _removeLastInPlace_1(_large), 1.0);
      }, []),
    );
    return _initializeSlots_3(_newAliasMethod_0(), _alias, _probability);
  }, ["self"]),
  "{ :self |\n\t\tlet probabilities = self.copy;\n\t\tlet count = probabilities.size;\n\t\tlet probability = List(count, nil);\n\t\tlet alias = List(count, nil);\n\t\tlet average = 1.0 / count;\n\t\tlet small = [];\n\t\tlet large = [];\n\t\t1L.toDo(count) { :i |\n\t\t\t(probabilities[i] >= average).if {\n\t\t\t\tlarge.addLast!(i)\n\t\t\t} {\n\t\t\t\tsmall.addLast!(i)\n\t\t\t}\n\t\t};\n\t\t{\n\t\t\tsmall.isEmpty | {\n\t\t\t\tlarge.isEmpty\n\t\t\t}\n\t\t}.whileFalse {\n\t\t\tlet less = small.removeLast!;\n\t\t\tlet more = large.removeLast!;\n\t\t\tprobability[less] := probabilities[less] * count;\n\t\t\talias[less] := more;\n\t\t\tprobabilities[more] := probabilities[more] + probabilities[less] - average;\n\t\t\t(probabilities[more] >= average).if {\n\t\t\t\tlarge.addLast!(more)\n\t\t\t} {\n\t\t\t\tsmall.addLast!(more)\n\t\t\t}\n\t\t};\n\t\t{\n\t\t\tsmall.isEmpty\n\t\t}.whileFalse {\n\t\t\tprobability[small.removeLast!] := 1.0\n\t\t};\n\t\t{\n\t\t\tlarge.isEmpty\n\t\t}.whileFalse {\n\t\t\tprobability[large.removeLast!] := 1.0\n\t\t};\n\t\tnewAliasMethod().initializeSlots(alias, probability)\n\t}",
);
