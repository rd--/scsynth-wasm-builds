_declareMethodList_3(["List"], "FiniteAutomata", [[
  ["iteratedFiniteAutomaton"],
  ["ruleList", "initialState", "initialCondition", "iterationCount"],
  "eyA6cnVsZUxpc3QgOmluaXRpYWxTdGF0ZSA6aW5pdGlhbENvbmRpdGlvbiA6aXRlcmF0aW9uQ291bnQgfAoJCWxldCBydWxlRGljdGlvbmFyeSA9IERpY3Rpb25hcnkocnVsZUxpc3QpOwoJCWxldCBhbnN3ZXIgPSBbaW5pdGlhbENvbmRpdGlvbl07CgkJaXRlcmF0aW9uQ291bnQudGltZXNSZXBlYXQgewoJCQlsZXQgc3RhdGUgPSBpbml0aWFsU3RhdGU7CgkJCWxldCBmaW5hbENvbmRpdGlvbiA9IGluaXRpYWxDb25kaXRpb24uY29sbGVjdCB7IDppbnB1dCB8CgkJCQlsZXQgW25leHRTdGF0ZSwgb3V0cHV0XSA9IHJ1bGVEaWN0aW9uYXJ5LmF0KFtzdGF0ZSwgaW5wdXRdKTsKCQkJCXN0YXRlIDo9IG5leHRTdGF0ZTsKCQkJCW91dHB1dAoJCQl9OwoJCQlhbnN3ZXIuYWRkIShmaW5hbENvbmRpdGlvbik7CgkJCWluaXRpYWxDb25kaXRpb24gOj0gZmluYWxDb25kaXRpb24KCQl9OwoJCWFuc3dlcgoJfQ==",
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
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "FiniteAutomata", [[
  ["turingMachineFromNumber"],
  ["n", "s", "k"],
  "eyA6biA6cyA6ayB8CgkJbGV0IHAgPSBuLmludGVnZXJEaWdpdHMoMkwgKiBzICogaywgcyAqIGspLnBhcnRpdGlvbihrKTsKCQlwLmRlZXBJbmRpY2VzLnNlbGVjdCB7IDppIHwKCQkJaS5zaXplID0gMkwKCQl9LmNvbGxlY3QgeyA6aSB8CgkJCWxldCBlID0gcC5hdFBhdGgoaSk7CgkJCWxldCBhID0gWzFMLCAtMUxdICogaSArIFswTCwga107CgkJCWxldCBiID0gWzFMLCAxTCwgMkxdICogZS5xdW90aWVudChbMkwgKiBrLCAyTCwgMUxdKS5tb2QoW3MsIGssIDJMXSkgKyBbMUwsIDBMLCAtMUxdOwoJCQlhIC0+IGIKCQl9Cgl9",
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
]]);
_declareMethodList_3(["List"], "FiniteAutomata", [[
  ["turingMachine"],
  ["ruleList", "initialConfiguration", "stepCount"],
  "eyA6cnVsZUxpc3QgOmluaXRpYWxDb25maWd1cmF0aW9uIDpzdGVwQ291bnQgfAoJCWxldCBpbml0aWFsU3RhdGUgPSBpbml0aWFsQ29uZmlndXJhdGlvblsxXTsKCQlsZXQgW2luaXRpYWxDZWxscywgY2VsbEJhY2tncm91bmRdID0gaW5pdGlhbENvbmZpZ3VyYXRpb25bMl07CgkJbGV0IGRlZmF1bHRDZWxsID0geyA6aSB8CgkJCWNlbGxCYWNrZ3JvdW5kLmF0V3JhcChpICsgMSkKCQl9OwoJCWxldCB0YXBlID0gTWFwKAoJCQlpbml0aWFsQ2VsbHMud2l0aEluZGV4Q29sbGVjdCB7IDpjIDppIHwKCQkJCShpIC0gMSkgLT4gYwoJCQl9CgkJKTsKCQlsZXQgYW5zd2VyID0gWwoJCQlbW2luaXRpYWxTdGF0ZSwgMF0sIHRhcGUuY29weV0KCQldOwoJCWxldCBjdXJyZW50U3RhdGUgPSBpbml0aWFsU3RhdGU7CgkJbGV0IHRhcGVJbmRleCA9IDA7CgkJbGV0IG1pbkluZGV4ID0gMDsKCQlsZXQgbWF4SW5kZXggPSAwOwoJCWxldCByZWxhdGl2ZUluZGV4ID0gMDsKCQlsZXQgdGFwZVRvTGlzdCA9IHsgOnQgfAoJCQltaW5JbmRleC50b0NvbGxlY3QobWF4SW5kZXgpIHsgOmkgfAoJCQkJdC5hdElmQWJzZW50KGkpIHsKCQkJCQlpLmRlZmF1bHRDZWxsCgkJCQl9CgkJCX0KCQl9OwoJCXJ1bGVMaXN0LmlzQXNzb2NpYXRpb25MaXN0LmlmRmFsc2UgewoJCQlsZXQgW24sIHMsIGtdID0gcnVsZUxpc3Q7CgkJCXJ1bGVMaXN0IDo9IHR1cmluZ01hY2hpbmVGcm9tTnVtYmVyKG4sIHMsIGspCgkJfTsKCQlzdGVwQ291bnQudGltZXNSZXBlYXQgewoJCQlsZXQgY2VsbFZhbHVlID0gdGFwZS5hdElmQWJzZW50KHRhcGVJbmRleCkgeyB0YXBlSW5kZXguZGVmYXVsdENlbGwgfTsKCQkJbGV0IFtuZXh0U3RhdGUsIG5leHRDZWxsVmFsdWUsIGluZGV4RGlmZmVyZW5jZV0gPSBydWxlTGlzdC5kZXRlY3QgeyA6ZWFjaCB8CgkJCQllYWNoLmtleSA9IFtjdXJyZW50U3RhdGUsIGNlbGxWYWx1ZV0KCQkJfS52YWx1ZTsKCQkJY3VycmVudFN0YXRlIDo9IG5leHRTdGF0ZTsKCQkJdGFwZVt0YXBlSW5kZXhdIDo9IG5leHRDZWxsVmFsdWU7CgkJCXRhcGVJbmRleCA6PSB0YXBlSW5kZXggKyBpbmRleERpZmZlcmVuY2U7CgkJCSh0YXBlSW5kZXggPCBtaW5JbmRleCkuaWZUcnVlIHsKCQkJCW1pbkluZGV4IDo9IHRhcGVJbmRleAoJCQl9OwoJCQkodGFwZUluZGV4ID4gbWF4SW5kZXgpLmlmVHJ1ZSB7CgkJCQltYXhJbmRleCA6PSB0YXBlSW5kZXgKCQkJfTsKCQkJYW5zd2VyLmFkZCEoW1tjdXJyZW50U3RhdGUsIHRhcGVJbmRleF0sIHRhcGUuY29weV0pCgkJfTsKCQlhbnN3ZXIuY29sbGVjdCB7IDplYWNoIHwKCQkJbGV0IFtzLCBkeF0gPSBlYWNoWzFdOwoJCQlbW3MsIGR4IC0gbWluSW5kZXggKyAxLCBkeF0sIHRhcGVUb0xpc3QoZWFjaFsyXSldCgkJfQoJfQ==",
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
]]);
