sl.extendTypeOrTraitWithMethod(
  "List",
  "FiniteAutomata",
  "iteratedFiniteAutomaton",
  ["ruleList", "initialState", "initialCondition", "iterationCount"],
  sl.annotateFunction(
    function (_ruleList, _initialState, _initialCondition, _iterationCount) {
      /* Statements */
      let _ruleDictionary = _Dictionary_1(_ruleList);
      let _answer = [_initialCondition];
      _timesRepeat_2(
        _iterationCount,
        sl.annotateFunction(function () {
          /* Statements */
          let _state = _initialState;
          let _finalCondition = _collect_2(
            _initialCondition,
            sl.annotateFunction(function (_input) {
              /* Statements */
              let __SplVar1 = _assertIsOfSize_2(
                _at_2(_ruleDictionary, [_state, _input]),
                2n,
              );
              let _nextState = _at_2(__SplVar1, 1n);
              let _output = _at_2(__SplVar1, 2n);
              _state = _nextState;
              return _output;
            }, ["input"]),
          );
          _addInPlace_2(_answer, _finalCondition);
          return _initialCondition = _finalCondition;
        }, []),
      );
      return _answer;
    },
    ["ruleList", "initialState", "initialCondition", "iterationCount"],
  ),
  "{ :ruleList :initialState :initialCondition :iterationCount |\n\t\tlet ruleDictionary = Dictionary(ruleList);\n\t\tlet answer = [initialCondition];\n\t\titerationCount.timesRepeat {\n\t\t\tlet state = initialState;\n\t\t\tlet finalCondition = initialCondition.collect { :input |\n\t\t\t\tlet [nextState, output] = ruleDictionary.at([state, input]);\n\t\t\t\tstate := nextState;\n\t\t\t\toutput\n\t\t\t};\n\t\t\tanswer.add!(finalCondition);\n\t\t\tinitialCondition := finalCondition\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FiniteAutomata",
  "turingMachineFromNumber",
  ["n", "s", "k"],
  sl.annotateFunction(function (_n, _s, _k) {
    /* Statements */
    let _p = _partition_2(
      _integerDigits_3(
        _n,
        _asterisk_2(_asterisk_2(2n, _s), _k),
        _asterisk_2(_s, _k),
      ),
      _k,
    );
    return _collect_2(
      _select_2(
        _deepIndices_1(_p),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _equalsSign_2(_size_1(_i), 2n);
        }, ["i"]),
      ),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _e = _atPath_2(_p, _i);
        let _a = _plusSign_2(_asterisk_2([1n, -1n], _i), [0n, _k]);
        let _b = _plusSign_2(
          _asterisk_2(
            [1n, 1n, 2n],
            _mod_2(_quotient_2(_e, [_asterisk_2(2n, _k), 2n, 1n]), [
              _s,
              _k,
              2n,
            ]),
          ),
          [1n, 0n, -1n],
        );
        return _hyphenMinusGreaterThanSign_2(_a, _b);
      }, ["i"]),
    );
  }, ["n", "s", "k"]),
  "{ :n :s :k |\n\t\tlet p = n.integerDigits(2L * s * k, s * k).partition(k);\n\t\tp.deepIndices.select { :i |\n\t\t\ti.size = 2L\n\t\t}.collect { :i |\n\t\t\tlet e = p.atPath(i);\n\t\t\tlet a = [1L, -1L] * i + [0L, k];\n\t\t\tlet b = [1L, 1L, 2L] * e.quotient([2L * k, 2L, 1L]).mod([s, k, 2L]) + [1L, 0L, -1L];\n\t\t\ta -> b\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FiniteAutomata",
  "turingMachineFromNumber",
  ["n", "s", "k"],
  sl.annotateFunction(function (_n, _s, _k) {
    /* Statements */
    let _p = _partition_2(
      _integerDigits_3(
        _n,
        _asterisk_2(_asterisk_2(2n, _s), _k),
        _asterisk_2(_s, _k),
      ),
      _k,
    );
    return _collect_2(
      _select_2(
        _deepIndices_1(_p),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _equalsSign_2(_size_1(_i), 2n);
        }, ["i"]),
      ),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _e = _atPath_2(_p, _i);
        let _a = _plusSign_2(_asterisk_2([1n, -1n], _i), [0n, _k]);
        let _b = _plusSign_2(
          _asterisk_2(
            [1n, 1n, 2n],
            _mod_2(_quotient_2(_e, [_asterisk_2(2n, _k), 2n, 1n]), [
              _s,
              _k,
              2n,
            ]),
          ),
          [1n, 0n, -1n],
        );
        return _hyphenMinusGreaterThanSign_2(_a, _b);
      }, ["i"]),
    );
  }, ["n", "s", "k"]),
  "{ :n :s :k |\n\t\tlet p = n.integerDigits(2L * s * k, s * k).partition(k);\n\t\tp.deepIndices.select { :i |\n\t\t\ti.size = 2L\n\t\t}.collect { :i |\n\t\t\tlet e = p.atPath(i);\n\t\t\tlet a = [1L, -1L] * i + [0L, k];\n\t\t\tlet b = [1L, 1L, 2L] * e.quotient([2L * k, 2L, 1L]).mod([s, k, 2L]) + [1L, 0L, -1L];\n\t\t\ta -> b\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "FiniteAutomata",
  "turingMachine",
  ["ruleList", "initialConfiguration", "stepCount"],
  sl.annotateFunction(function (_ruleList, _initialConfiguration, _stepCount) {
    /* Statements */
    let _initialState = _at_2(_initialConfiguration, 1n);
    let __SplVar2 = _assertIsOfSize_2(_at_2(_initialConfiguration, 2n), 2n);
    let _initialCells = _at_2(__SplVar2, 1n);
    let _cellBackground = _at_2(__SplVar2, 2n);
    let _defaultCell_1 = sl.annotateFunction(function (_i) {
      /* Statements */
      return _atWrap_2(_cellBackground, _plusSign_2(_i, 1n));
    }, ["i"]);
    sl.splArityCheck(_defaultCell_1, 1, "Initializer: _defaultCell_1");
    let _tape = _Map_1(
      _withIndexCollect_2(
        _initialCells,
        sl.annotateFunction(function (_c, _i) {
          /* Statements */
          return _hyphenMinusGreaterThanSign_2(_hyphenMinus_2(_i, 1n), _c);
        }, ["c", "i"]),
      ),
    );
    let _answer = [[[_initialState, 0n], _copy_1(_tape)]];
    let _currentState = _initialState;
    let _tapeIndex = 0n;
    let _minIndex = 0n;
    let _maxIndex = 0n;
    let _relativeIndex = 0n;
    let _tapeToList_1 = sl.annotateFunction(function (_t) {
      /* Statements */
      return _toCollect_3(
        _minIndex,
        _maxIndex,
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _atIfAbsent_3(
            _t,
            _i,
            sl.annotateFunction(function () {
              /* Statements */
              return _defaultCell_1(_i);
            }, []),
          );
        }, ["i"]),
      );
    }, ["t"]);
    sl.splArityCheck(_tapeToList_1, 1, "Initializer: _tapeToList_1");
    _ifFalse_2(
      _isAssociationList_1(_ruleList),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar3 = _assertIsOfSize_2(_ruleList, 3n);
        let _n = _at_2(__SplVar3, 1n);
        let _s = _at_2(__SplVar3, 2n);
        let _k = _at_2(__SplVar3, 3n);
        return _ruleList = _turingMachineFromNumber_3(_n, _s, _k);
      }, []),
    );
    _timesRepeat_2(
      _stepCount,
      sl.annotateFunction(function () {
        /* Statements */
        let _cellValue = _atIfAbsent_3(
          _tape,
          _tapeIndex,
          sl.annotateFunction(function () {
            /* Statements */
            return _defaultCell_1(_tapeIndex);
          }, []),
        );
        let __SplVar4 = _assertIsOfSize_2(
          _value_1(_detect_2(
            _ruleList,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _equalsSign_2(_key_1(_each), [_currentState, _cellValue]);
            }, ["each"]),
          )),
          3n,
        );
        let _nextState = _at_2(__SplVar4, 1n);
        let _nextCellValue = _at_2(__SplVar4, 2n);
        let _indexDifference = _at_2(__SplVar4, 3n);
        _currentState = _nextState;
        _putInPlace_3(_tape, _tapeIndex, _nextCellValue);
        _tapeIndex = _plusSign_2(_tapeIndex, _indexDifference);
        _ifTrue_2(
          _lessThanSign_2(_tapeIndex, _minIndex),
          sl.annotateFunction(function () {
            /* Statements */
            return _minIndex = _tapeIndex;
          }, []),
        );
        _ifTrue_2(
          _greaterThanSign_2(_tapeIndex, _maxIndex),
          sl.annotateFunction(function () {
            /* Statements */
            return _maxIndex = _tapeIndex;
          }, []),
        );
        return _addInPlace_2(_answer, [
          [_currentState, _tapeIndex],
          _copy_1(_tape),
        ]);
      }, []),
    );
    return _collect_2(
      _answer,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar5 = _assertIsOfSize_2(_at_2(_each, 1n), 2n);
        let _s = _at_2(__SplVar5, 1n);
        let _dx = _at_2(__SplVar5, 2n);
        return [
          [_s, _plusSign_2(_hyphenMinus_2(_dx, _minIndex), 1n), _dx],
          _tapeToList_1(_at_2(_each, 2n)),
        ];
      }, ["each"]),
    );
  }, ["ruleList", "initialConfiguration", "stepCount"]),
  "{ :ruleList :initialConfiguration :stepCount |\n\t\tlet initialState = initialConfiguration[1];\n\t\tlet [initialCells, cellBackground] = initialConfiguration[2];\n\t\tlet defaultCell = { :i |\n\t\t\tcellBackground.atWrap(i + 1)\n\t\t};\n\t\tlet tape = Map(\n\t\t\tinitialCells.withIndexCollect { :c :i |\n\t\t\t\t(i - 1) -> c\n\t\t\t}\n\t\t);\n\t\tlet answer = [\n\t\t\t[[initialState, 0], tape.copy]\n\t\t];\n\t\tlet currentState = initialState;\n\t\tlet tapeIndex = 0;\n\t\tlet minIndex = 0;\n\t\tlet maxIndex = 0;\n\t\tlet relativeIndex = 0;\n\t\tlet tapeToList = { :t |\n\t\t\tminIndex.toCollect(maxIndex) { :i |\n\t\t\t\tt.atIfAbsent(i) {\n\t\t\t\t\ti.defaultCell\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\truleList.isAssociationList.ifFalse {\n\t\t\tlet [n, s, k] = ruleList;\n\t\t\truleList := turingMachineFromNumber(n, s, k)\n\t\t};\n\t\tstepCount.timesRepeat {\n\t\t\tlet cellValue = tape.atIfAbsent(tapeIndex) { tapeIndex.defaultCell };\n\t\t\tlet [nextState, nextCellValue, indexDifference] = ruleList.detect { :each |\n\t\t\t\teach.key = [currentState, cellValue]\n\t\t\t}.value;\n\t\t\tcurrentState := nextState;\n\t\t\ttape[tapeIndex] := nextCellValue;\n\t\t\ttapeIndex := tapeIndex + indexDifference;\n\t\t\t(tapeIndex < minIndex).ifTrue {\n\t\t\t\tminIndex := tapeIndex\n\t\t\t};\n\t\t\t(tapeIndex > maxIndex).ifTrue {\n\t\t\t\tmaxIndex := tapeIndex\n\t\t\t};\n\t\t\tanswer.add!([[currentState, tapeIndex], tape.copy])\n\t\t};\n\t\tanswer.collect { :each |\n\t\t\tlet [s, dx] = each[1];\n\t\t\t[[s, dx - minIndex + 1, dx], tapeToList(each[2])]\n\t\t}\n\t}",
);
