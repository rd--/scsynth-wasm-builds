sl.extendTypeOrTraitWithMethod(
  "Float",
  "Mix",
  "sparseMatrixMixer",
  ["numOutputs", "inputList", "sparseMatrix"],
  sl.annotateFunction(function (_numOutputs, _inputList, _sparseMatrix) {
    /* Statements */
    let _answer = _List_2(_numOutputs, _dc_1(0n));
    _do_2(
      _sparseMatrix,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_each, 3n);
        let _inputIndex = _at_2(__SplVar1, 1n);
        let _outputIndex = _at_2(__SplVar1, 2n);
        let _gain = _at_2(__SplVar1, 3n);
        return _putInPlace_3(
          _answer,
          _outputIndex,
          _asterisk_2(
            _plusSign_2(
              _at_2(_answer, _outputIndex),
              _at_2(_inputList, _inputIndex),
            ),
            _gain,
          ),
        );
      }, ["each"]),
    );
    return _answer;
  }, ["numOutputs", "inputList", "sparseMatrix"]),
  "{ :numOutputs :inputList :sparseMatrix |\n\t\tlet answer = List(numOutputs, dc(0));\n\t\tsparseMatrix.do { :each |\n\t\t\tlet [inputIndex, outputIndex, gain] = each;\n\t\t\t/* ['SparseMatrixMixer', each].printLine; */\n\t\t\tanswer[outputIndex] := answer[outputIndex] + inputList[inputIndex] * gain\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Mix",
  "sparseMatrixMixer",
  ["numOutputs", "inputList", "sparseMatrix"],
  sl.annotateFunction(function (_numOutputs, _inputList, _sparseMatrix) {
    /* Statements */
    let _answer = _List_2(_numOutputs, _dc_1(0n));
    _do_2(
      _sparseMatrix,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_each, 3n);
        let _inputIndex = _at_2(__SplVar1, 1n);
        let _outputIndex = _at_2(__SplVar1, 2n);
        let _gain = _at_2(__SplVar1, 3n);
        return _putInPlace_3(
          _answer,
          _outputIndex,
          _asterisk_2(
            _plusSign_2(
              _at_2(_answer, _outputIndex),
              _at_2(_inputList, _inputIndex),
            ),
            _gain,
          ),
        );
      }, ["each"]),
    );
    return _answer;
  }, ["numOutputs", "inputList", "sparseMatrix"]),
  "{ :numOutputs :inputList :sparseMatrix |\n\t\tlet answer = List(numOutputs, dc(0));\n\t\tsparseMatrix.do { :each |\n\t\t\tlet [inputIndex, outputIndex, gain] = each;\n\t\t\t/* ['SparseMatrixMixer', each].printLine; */\n\t\t\tanswer[outputIndex] := answer[outputIndex] + inputList[inputIndex] * gain\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Cache",
  "Mix",
  "mixRuleSparseMatrixTable",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atIfAbsentPutInPlace_3(
      _cache_1(_self),
      "mixRuleSparseMatrixTable",
      sl.annotateFunction(function () {
        /* Statements */
        let _ones_1 = sl.annotateFunction(function (_k) {
          /* Statements */
          return _List_2(_k, 1n);
        }, ["k"]);
        sl.splArityCheck(_ones_1, 1, "Initializer: _ones_1");
        return _Record_1([
          ["2×2→1×4", _transpose_1([_iota_1(4n), _iota_1(4n), _ones_1(4n)])],
          [
            "4×2→1×4",
            _transpose_1([
              _iota_1(8n),
              [1n, 2n, 2n, 3n, 3n, 4n, 4n, 1n],
              _ones_1(8n),
            ]),
          ],
          ["4×2→1×8", _transpose_1([_iota_1(8n), _iota_1(8n), _ones_1(8n)])],
          [
            "8×2→1×8",
            _transpose_1([_iota_1(16n), [
              1n,
              2n,
              2n,
              3n,
              3n,
              4n,
              4n,
              5n,
              5n,
              6n,
              6n,
              7n,
              7n,
              8n,
              8n,
              1n,
            ], _ones_1(16n)]),
          ],
          [
            "8×2→2×4",
            _transpose_1([
              _iota_1(16n),
              _binaryApply_3(_x_1(_plusSign_2), [0n, 4n], [
                1n,
                2n,
                2n,
                3n,
                3n,
                4n,
                4n,
                1n,
              ]),
              _ones_1(16n),
            ]),
          ],
          [
            "16×2→2×8",
            _transpose_1([
              _iota_1(32n),
              _binaryApply_3(_x_1(_plusSign_2), [0n, 8n], [
                1n,
                2n,
                2n,
                3n,
                3n,
                4n,
                4n,
                5n,
                5n,
                6n,
                6n,
                7n,
                7n,
                8n,
                8n,
                1n,
              ]),
              _ones_1(32n),
            ]),
          ],
          [
            "16×2→4×4",
            _transpose_1([
              _iota_1(32n),
              _binaryApply_3(_x_1(_plusSign_2), [0n, 4n, 8n, 12n], [
                1n,
                2n,
                2n,
                3n,
                3n,
                4n,
                4n,
                1n,
              ]),
              _ones_1(32n),
            ]),
          ],
          [
            "2×2→1×8",
            _transpose_1([_iota_1(4n), [8n, 2n, 4n, 6n], _ones_1(4n)]),
          ],
          [
            "3×2→1×8",
            _transpose_1([_iota_1(6n), [8n, 2n, 7n, 3n, 6n, 4n], _ones_1(6n)]),
          ],
          [
            "3×6→1×2+1×8+2×4",
            _transpose_1([_iota_1(18n), _iota_1(18n), _ones_1(18n)]),
          ],
          ["4×2→1×8", _transpose_1([_iota_1(8n), _iota_1(8n), _ones_1(8n)])],
          [
            "5×2→1×2+1×8",
            _transpose_1([_iota_1(10n), _iota_1(10n), _ones_1(10n)]),
          ],
          [
            "6×2→1×8+2×4",
            _transpose_1([_iota_1(12n), _iota_1(12n), _ones_1(12n)]),
          ],
          [
            "7×2→1×8+2×4",
            _transpose_1([_iota_1(14n), _iota_1(14n), _ones_1(14n)]),
          ],
          ["8×1→1×8", _transpose_1([_iota_1(8n), _iota_1(8n), _ones_1(8n)])],
          [
            "9×2→1×2+1×8+2×4",
            _transpose_1([_iota_1(18n), _iota_1(18n), _ones_1(18n)]),
          ],
          [
            "10×2→1×2+1×8+2×4",
            _transpose_1([
              _iota_1(20n),
              _catenate_1([
                [1n, 2n],
                _binaryApply_3(_x_1(_plusSign_2), [2n, 10n], _iota_1(8n)),
                _plusSign_2(2n, [1n, 5n]),
              ]),
              _ones_1(20n),
            ]),
          ],
          [
            "11×2→1×2+1×8+2×4",
            _transpose_1([
              _iota_1(22n),
              _catenate_1([
                [1n, 2n],
                _binaryApply_3(_x_1(_plusSign_2), [2n, 10n], _iota_1(8n)),
                _plusSign_2(2n, [1n, 5n, 3n, 7n]),
              ]),
              _ones_1(22n),
            ]),
          ],
          [
            "12×2→1×2+1×8+2×4",
            _transpose_1([
              _iota_1(24n),
              _catenate_1([
                [1n, 2n],
                _binaryApply_3(_x_1(_plusSign_2), [2n, 10n], _iota_1(8n)),
                _plusSign_2(2n, [1n, 5n, 3n, 7n, 4n, 8n]),
              ]),
              _ones_1(24n),
            ]),
          ],
          [
            "13×2→1×2+1×8+2×4",
            _transpose_1([
              _iota_1(26n),
              _catenate_1([
                [1n, 2n],
                _binaryApply_3(_x_1(_plusSign_2), [2n, 10n], _iota_1(8n)),
                _plusSign_2(2n, [1n, 5n, 3n, 7n, 4n, 8n, 2n, 6n]),
              ]),
              _ones_1(26n),
            ]),
          ],
          [
            "1×8+2×4→1×8+2×4",
            _transpose_1([_iota_1(16n), _iota_1(16n), _ones_1(16n)]),
          ],
          [
            "16×2→1×8+2×4",
            _transpose_1([
              _iota_1(32n),
              _catenate_1([
                [
                  1n,
                  2n,
                  2n,
                  3n,
                  3n,
                  4n,
                  4n,
                  5n,
                  5n,
                  6n,
                  6n,
                  7n,
                  7n,
                  8n,
                  8n,
                  1n,
                ],
                _binaryApply_3(_x_1(_plusSign_2), [8n, 12n], [
                  1n,
                  2n,
                  2n,
                  4n,
                  4n,
                  3n,
                  3n,
                  1n,
                ]),
              ]),
              _ones_1(32n),
            ]),
          ],
        ]);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.cache.atIfAbsentPut!('mixRuleSparseMatrixTable') {\n\t\t\tlet ones = { :k | List(k, 1) };\n\t\t\t(\n\t\t\t\t'2×2→1×4': [\n\t\t\t\t\t4.iota,\n\t\t\t\t\t4.iota,\n\t\t\t\t\t4.ones\n\t\t\t\t].transpose,\n\t\t\t\t'4×2→1×4': [\n\t\t\t\t\t8.iota,\n\t\t\t\t\t[1 2 2 3 3 4 4 1],\n\t\t\t\t\t8.ones\n\t\t\t\t].transpose,\n\t\t\t\t'4×2→1×8': [\n\t\t\t\t\t8.iota,\n\t\t\t\t\t8.iota,\n\t\t\t\t\t8.ones\n\t\t\t\t].transpose,\n\t\t\t\t'8×2→1×8': [\n\t\t\t\t\t16.iota,\n\t\t\t\t\t[1 2 2 3 3 4 4 5 5 6 6 7 7 8 8 1],\n\t\t\t\t\t16.ones\n\t\t\t\t].transpose,\n\t\t\t\t'8×2→2×4': [\n\t\t\t\t\t16.iota,\n\t\t\t\t\t[0 4] +.x [1 2 2 3 3 4 4 1],\n\t\t\t\t\t16.ones\n\t\t\t\t].transpose,\n\t\t\t\t'16×2→2×8': [\n\t\t\t\t\t32.iota,\n\t\t\t\t\t[0 8] +.x [1 2 2 3 3 4 4 5 5 6 6 7 7 8 8 1],\n\t\t\t\t\t32.ones\n\t\t\t\t].transpose,\n\t\t\t\t'16×2→4×4': [\n\t\t\t\t\t32.iota,\n\t\t\t\t\t[0 4 8 12] +.x [1 2 2 3 3 4 4 1],\n\t\t\t\t\t32.ones\n\t\t\t\t].transpose,\n\t\t\t\t'2×2→1×8': [\n\t\t\t\t\t4.iota,\n\t\t\t\t\t[8 2 4 6],\n\t\t\t\t\t4.ones\n\t\t\t\t].transpose,\n\t\t\t\t'3×2→1×8': [\n\t\t\t\t\t6.iota,\n\t\t\t\t\t[8 2 7 3 6 4],\n\t\t\t\t\t6.ones\n\t\t\t\t].transpose,\n\t\t\t\t'3×6→1×2+1×8+2×4': [\n\t\t\t\t\t18.iota,\n\t\t\t\t\t18.iota,\n\t\t\t\t\t18.ones\n\t\t\t\t].transpose,\n\t\t\t\t'4×2→1×8': [\n\t\t\t\t\t8.iota,\n\t\t\t\t\t8.iota,\n\t\t\t\t\t8.ones\n\t\t\t\t].transpose,\n\t\t\t\t'5×2→1×2+1×8': [\n\t\t\t\t\t10.iota,\n\t\t\t\t\t10.iota,\n\t\t\t\t\t10.ones\n\t\t\t\t].transpose,\n\t\t\t\t'6×2→1×8+2×4': [\n\t\t\t\t\t12.iota,\n\t\t\t\t\t12.iota,\n\t\t\t\t\t12.ones\n\t\t\t\t].transpose,\n\t\t\t\t'7×2→1×8+2×4': [\n\t\t\t\t\t14.iota,\n\t\t\t\t\t14.iota,\n\t\t\t\t\t14.ones\n\t\t\t\t].transpose,\n\t\t\t\t'8×1→1×8': [\n\t\t\t\t\t8.iota,\n\t\t\t\t\t8.iota,\n\t\t\t\t\t8.ones\n\t\t\t\t].transpose,\n\t\t\t\t'9×2→1×2+1×8+2×4': [\n\t\t\t\t\t18.iota,\n\t\t\t\t\t18.iota,\n\t\t\t\t\t18.ones\n\t\t\t\t].transpose,\n\t\t\t\t'10×2→1×2+1×8+2×4': [\n\t\t\t\t\t20.iota,\n\t\t\t\t\t[\n\t\t\t\t\t\t[1 2],\n\t\t\t\t\t\t[2 10] +.x 8.iota,\n\t\t\t\t\t\t2 + [1 5]\n\t\t\t\t\t].catenate,\n\t\t\t\t\t20.ones\n\t\t\t\t].transpose,\n\t\t\t\t'11×2→1×2+1×8+2×4': [\n\t\t\t\t\t22.iota,\n\t\t\t\t\t[\n\t\t\t\t\t\t[1 2],\n\t\t\t\t\t\t[2 10] +.x 8.iota,\n\t\t\t\t\t\t2 + [1 5 3 7]\n\t\t\t\t\t].catenate,\n\t\t\t\t\t22.ones\n\t\t\t\t].transpose,\n\t\t\t\t'12×2→1×2+1×8+2×4': [\n\t\t\t\t\t24.iota,\n\t\t\t\t\t[\n\t\t\t\t\t\t[1 2],\n\t\t\t\t\t\t[2 10] +.x 8.iota,\n\t\t\t\t\t\t2 + [1 5 3 7 4 8]\n\t\t\t\t\t].catenate,\n\t\t\t\t\t24.ones\n\t\t\t\t].transpose,\n\t\t\t\t'13×2→1×2+1×8+2×4': [\n\t\t\t\t\t26.iota,\n\t\t\t\t\t[\n\t\t\t\t\t\t[1 2],\n\t\t\t\t\t\t[2 10] +.x 8.iota,\n\t\t\t\t\t\t2 + [1 5 3 7 4 8 2 6]\n\t\t\t\t\t].catenate,\n\t\t\t\t\t26.ones\n\t\t\t\t].transpose,\n\t\t\t\t'1×8+2×4→1×8+2×4': [\n\t\t\t\t\t16.iota,\n\t\t\t\t\t16.iota,\n\t\t\t\t\t16.ones\n\t\t\t\t].transpose,\n\t\t\t\t'16×2→1×8+2×4': [\n\t\t\t\t\t32.iota,\n\t\t\t\t\t[\n\t\t\t\t\t\t[1 2 2 3 3 4 4 5 5 6 6 7 7 8 8 1],\n\t\t\t\t\t\t[8 12] +.x [1 2 2 4 4 3 3 1]\n\t\t\t\t\t].catenate,\n\t\t\t\t\t32.ones\n\t\t\t\t].transpose\n\t\t\t)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Mix",
  "lowFrequencySendsSparseMatrix",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _lowFrequencySends = _preference_3(
      _system,
      "ScSynth/Outputs/Mixer/LowFrequency/Sends",
      [],
    );
    let _lowFrequencyGain = _preference_3(
      _system,
      "ScSynth/Outputs/Mixer/LowFrequency/Gain",
      1n,
    );
    return _toCollect_3(
      1n,
      _sum_1(_shape_1(_self)),
      sl.annotateFunction(function (_input) {
        /* Statements */
        return [
          _input,
          _atWrap_2(_lowFrequencySends, _input),
          _lowFrequencyGain,
        ];
      }, ["input"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet lowFrequencySends = system.preference('ScSynth/Outputs/Mixer/LowFrequency/Sends', []);\n\t\tlet lowFrequencyGain = system.preference('ScSynth/Outputs/Mixer/LowFrequency/Gain', 1);\n\t\t1.toCollect(self.shape.sum) { :input |\n\t\t\t[\n\t\t\t\tinput,\n\t\t\t\tlowFrequencySends.atWrap(input),\n\t\t\t\tlowFrequencyGain\n\t\t\t]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Mix",
  "mix",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _ruleTable = _preference_3(_system, "ScSynth/Outputs/Mixer/RuleTable", [
      ["1×2", [1n, 2n]],
    ]);
    let _runList = _RunArray_1(_collect_2(_self, _size_1));
    let _derivedPrefix = _plusSignPlusSign_2(
      _stringIntercalate_2(
        _runLengthsAndValuesCollect_2(
          _runList,
          sl.annotateFunction(function (_run, _value) {
            /* Statements */
            return _stringIntercalate_2([
              _printString_1(_run),
              _printString_1(_value),
            ], "×");
          }, ["run", "value"]),
        ),
        "+",
      ),
      "→",
    );
    return _mixByAvailableNamedRule_3(_self, _derivedPrefix, _ruleTable);
  }, ["self"]),
  "{ :self |\n\t\tlet ruleTable = system.preference('ScSynth/Outputs/Mixer/RuleTable', [['1×2', [1, 2]]]);\n\t\tlet runList = self.collect(size/1).RunArray;\n\t\tlet derivedPrefix = runList.runLengthsAndValuesCollect { :run :value |\n\t\t\t[run.printString, value.printString].stringIntercalate('×')\n\t\t}.stringIntercalate('+') ++ '→';\n\t\t/* ['Mix', ruleTable, derivedPrefix].printLine; */\n\t\tself.mixByAvailableNamedRule(derivedPrefix, ruleTable)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Mix",
  "mixByAvailableNamedRule",
  ["self", "prefix", "ruleTable"],
  sl.annotateFunction(function (_self, _prefix, _ruleTable) {
    /* Statements */
    let _sparseMatrixTable = _mixRuleSparseMatrixTable_1(_system);
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Block definition: _return_1",
      ); /* Statements */
      _do_2(
        _ruleTable,
        sl.annotateFunction(function (_each) {
          /* Statements */
          let __SplVar2 = _assertIsOfSize_2(_each, 2n);
          let _name = _at_2(__SplVar2, 1n);
          let _busesByIndex = _at_2(__SplVar2, 2n);
          return _atIfPresent_3(
            _sparseMatrixTable,
            _plusSignPlusSign_2(_prefix, _name),
            sl.annotateFunction(function (_entries) {
              /* Statements */
              let _inputs = _catenate_1(_self);
              let _reindexedEntries = _collect_2(
                _entries,
                sl.annotateFunction(function (_entry) {
                  /* Statements */
                  return [
                    _first_1(_entry),
                    _at_2(_busesByIndex, _second_1(_entry)),
                    _third_1(_entry),
                  ];
                }, ["entry"]),
              );
              let _channelCount = _max_1(
                _collect_2(_reindexedEntries, _second_1),
              );
              return _return_1(
                _sparseMatrixMixer_3(
                  _channelCount,
                  _catenate_1(_self),
                  _plusSignPlusSign_2(
                    _reindexedEntries,
                    _lowFrequencySendsSparseMatrix_1(_self),
                  ),
                ),
              );
            }, ["entries"]),
          );
        }, ["each"]),
      );
      return _sum_1(_self);
    }, ["return/1"]));
  }, ["self", "prefix", "ruleTable"]),
  "{ :self :prefix :ruleTable |\n\t\tlet sparseMatrixTable = system.mixRuleSparseMatrixTable;\n\t\twithReturn { :return/1 |\n\t\t\truleTable.do { :each |\n\t\t\t\tlet [name, busesByIndex] = each;\n\t\t\t\t/* ['mixByAvailableNamedRule', each, prefix].printLine; */\n\t\t\t\tsparseMatrixTable.atIfPresent(prefix ++ name) { :entries |\n\t\t\t\t\tlet inputs = self.catenate;\n\t\t\t\t\tlet reindexedEntries = entries.collect { :entry |\n\t\t\t\t\t\t[\n\t\t\t\t\t\t\tentry.first,\n\t\t\t\t\t\t\tbusesByIndex[entry.second],\n\t\t\t\t\t\t\tentry.third\n\t\t\t\t\t\t]\n\t\t\t\t\t};\n\t\t\t\t\tlet channelCount = reindexedEntries.collect(second/1).max;\n\t\t\t\t\t/* ['mixByAvailableNamedRule', channelCount, self.shape, reindexedEntries].printLine; */\n\t\t\t\t\tsparseMatrixMixer(\n\t\t\t\t\t\tchannelCount,\n\t\t\t\t\t\tself.catenate,\n\t\t\t\t\t\treindexedEntries ++ self.lowFrequencySendsSparseMatrix\n\t\t\t\t\t).return\n\t\t\t\t}\n\t\t\t};\n\t\t\tself.sum\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Mix",
  "optimisedSum",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _greaterThanSignEqualsSign_2(_size_1(_self), 4n),
      sl.annotateFunction(function () {
        /* Statements */
        let _prefix = _plus_4(
          _at_2(_self, 1n),
          _at_2(_self, 2n),
          _at_2(_self, 3n),
          _at_2(_self, 4n),
        );
        return _if_3(
          _equalsSign_2(_size_1(_self), 4n),
          sl.annotateFunction(function () {
            /* Statements */
            return _prefix;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(
              _prefix,
              _optimisedSum_1(_copyFromTo_3(_self, 5n, _size_1(_self))),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _sum_1(_self);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self.size >= 4).if {\n\t\t\tlet prefix = plus(self[1], self[2], self[3], self[4]);\n\t\t\t(self.size = 4).if {\n\t\t\t\tprefix\n\t\t\t} {\n\t\t\t\tprefix + optimisedSum(self.copyFromTo(5, self.size))\n\t\t\t}\n\t\t} {\n\t\t\tself.sum\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Mix",
  "splay",
  ["inList", "spread"],
  sl.annotateFunction(function (_inList, _spread) {
    /* Statements */
    let _numberOfChannels = _mainOutputs_1(_scSynth_1(_system));
    let _orientation = _mainOrientation_1(_scSynth_1(_system));
    return _if_3(
      _ampersand_2(
        _equalsSign_2(_size_1(_inList), _numberOfChannels),
        sl.annotateFunction(function () {
          /* Statements */
          return _ampersand_2(
            _isFloat_1(_spread),
            sl.annotateFunction(function () {
              /* Statements */
              return _equalsSign_2(_spread, 1n);
            }, []),
          );
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _inList;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_numberOfChannels, 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return _splay2_5(_inList, _spread, 1n, 0n, true);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _splayAz_8(
              _numberOfChannels,
              _inList,
              _spread,
              1n,
              2n,
              0n,
              _orientation,
              true,
            );
          }, []),
        );
      }, []),
    );
  }, ["inList", "spread"]),
  "{ :inList :spread |\n\t\tlet numberOfChannels = system.scSynth.mainOutputs;\n\t\tlet orientation = system.scSynth.mainOrientation;\n\t\t(\n\t\t\tinList.size = numberOfChannels & {\n\t\t\t\tspread.isFloat & {\n\t\t\t\t\tspread = 1\n\t\t\t\t}\n\t\t\t}\n\t\t).if {\n\t\t\tinList\n\t\t} {\n\t\t\t(numberOfChannels = 2).if {\n\t\t\t\tsplay2(inList, spread, 1, 0, true)\n\t\t\t} {\n\t\t\t\tsplayAz(numberOfChannels, inList, spread, 1, 2, 0, orientation, true)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Mix",
  "splay",
  ["inList"],
  sl.annotateFunction(function (_inList) {
    /* Statements */
    return _splay_2(_inList, 1n);
  }, ["inList"]),
  "{ :inList |\n\t\tsplay(inList, 1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Ugen",
  "Mix",
  "eqPan",
  ["input", "position"],
  sl.annotateFunction(function (_input, _position) {
    /* Statements */
    let _numberOfChannels = _mainOutputs_1(_scSynth_1(_system));
    let _orientation = _mainOrientation_1(_scSynth_1(_system));
    return _if_3(
      _equalsSign_2(_numberOfChannels, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _eqPan2_2(_input, _position);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _panAz_6(
          _numberOfChannels,
          _input,
          _position,
          1n,
          2n,
          _orientation,
        );
      }, []),
    );
  }, ["input", "position"]),
  "{ :input :position |\n\t\tlet numberOfChannels = system.scSynth.mainOutputs;\n\t\tlet orientation = system.scSynth.mainOrientation;\n\t\t(numberOfChannels = 2).if {\n\t\t\teqPan2(input, position)\n\t\t} {\n\t\t\tpanAz(numberOfChannels, input, position, 1, 2, orientation)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Mix",
  "eqPan",
  ["input", "position"],
  sl.annotateFunction(function (_input, _position) {
    /* Statements */
    let _numberOfChannels = _mainOutputs_1(_scSynth_1(_system));
    let _orientation = _mainOrientation_1(_scSynth_1(_system));
    return _if_3(
      _equalsSign_2(_numberOfChannels, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _eqPan2_2(_input, _position);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _panAz_6(
          _numberOfChannels,
          _input,
          _position,
          1n,
          2n,
          _orientation,
        );
      }, []),
    );
  }, ["input", "position"]),
  "{ :input :position |\n\t\tlet numberOfChannels = system.scSynth.mainOutputs;\n\t\tlet orientation = system.scSynth.mainOrientation;\n\t\t(numberOfChannels = 2).if {\n\t\t\teqPan2(input, position)\n\t\t} {\n\t\t\tpanAz(numberOfChannels, input, position, 1, 2, orientation)\n\t\t}\n\t}",
);
