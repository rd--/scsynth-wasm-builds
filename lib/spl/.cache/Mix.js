_declareMethodList_3(["Integer"], "Mix", [[
  ["sparseMatrixMixer"],
  ["numOutputs", "inputList", "sparseMatrix"],
  "eyA6bnVtT3V0cHV0cyA6aW5wdXRMaXN0IDpzcGFyc2VNYXRyaXggfAoJCWxldCBhbnN3ZXIgPSBMaXN0KG51bU91dHB1dHMsIGRjKDApKTsKCQlzcGFyc2VNYXRyaXguZG8geyA6ZWFjaCB8CgkJCWxldCBbaW5wdXRJbmRleCwgb3V0cHV0SW5kZXgsIGdhaW5dID0gZWFjaDsKCQkJLyogWydTcGFyc2VNYXRyaXhNaXhlcicsIGVhY2hdLnByaW50TGluZTsgKi8KCQkJYW5zd2VyW291dHB1dEluZGV4XSA6PSBhbnN3ZXJbb3V0cHV0SW5kZXhdICsgaW5wdXRMaXN0W2lucHV0SW5kZXhdICogZ2FpbgoJCX07CgkJYW5zd2VyCgl9",
  function (_numOutputs, _inputList, _sparseMatrix) {
    let _answer = _List_2(_numOutputs, _dc_1(0n));
    _do_2(_sparseMatrix, function (_each) {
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
    });
    return _answer;
  },
]]);
_declareMethodList_3(["@Cache"], "Mix", [[
  ["mixRuleSparseMatrixTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZS5hdElmQWJzZW50UHV0ISgnbWl4UnVsZVNwYXJzZU1hdHJpeFRhYmxlJykgewoJCQlsZXQgb25lcyA9IHsgOmsgfCBMaXN0KGssIDEpIH07CgkJCSgKCQkJCScyw5cy4oaSMcOXNCc6IFsKCQkJCQk0LmlvdGEsCgkJCQkJNC5pb3RhLAoJCQkJCTQub25lcwoJCQkJXS50cmFuc3Bvc2UsCgkJCQknNMOXMuKGkjHDlzQnOiBbCgkJCQkJOC5pb3RhLAoJCQkJCVsxIDIgMiAzIDMgNCA0IDFdLAoJCQkJCTgub25lcwoJCQkJXS50cmFuc3Bvc2UsCgkJCQknNMOXMuKGkjHDlzgnOiBbCgkJCQkJOC5pb3RhLAoJCQkJCTguaW90YSwKCQkJCQk4Lm9uZXMKCQkJCV0udHJhbnNwb3NlLAoJCQkJJzjDlzLihpIxw5c4JzogWwoJCQkJCTE2LmlvdGEsCgkJCQkJWzEgMiAyIDMgMyA0IDQgNSA1IDYgNiA3IDcgOCA4IDFdLAoJCQkJCTE2Lm9uZXMKCQkJCV0udHJhbnNwb3NlLAoJCQkJJzjDlzLihpIyw5c0JzogWwoJCQkJCTE2LmlvdGEsCgkJCQkJWzAgNF0gKy54IFsxIDIgMiAzIDMgNCA0IDFdLAoJCQkJCTE2Lm9uZXMKCQkJCV0udHJhbnNwb3NlLAoJCQkJJzE2w5cy4oaSMsOXOCc6IFsKCQkJCQkzMi5pb3RhLAoJCQkJCVswIDhdICsueCBbMSAyIDIgMyAzIDQgNCA1IDUgNiA2IDcgNyA4IDggMV0sCgkJCQkJMzIub25lcwoJCQkJXS50cmFuc3Bvc2UsCgkJCQknMTbDlzLihpI0w5c0JzogWwoJCQkJCTMyLmlvdGEsCgkJCQkJWzAgNCA4IDEyXSArLnggWzEgMiAyIDMgMyA0IDQgMV0sCgkJCQkJMzIub25lcwoJCQkJXS50cmFuc3Bvc2UsCgkJCQknMsOXMuKGkjHDlzgnOiBbCgkJCQkJNC5pb3RhLAoJCQkJCVs4IDIgNCA2XSwKCQkJCQk0Lm9uZXMKCQkJCV0udHJhbnNwb3NlLAoJCQkJJzPDlzLihpIxw5c4JzogWwoJCQkJCTYuaW90YSwKCQkJCQlbOCAyIDcgMyA2IDRdLAoJCQkJCTYub25lcwoJCQkJXS50cmFuc3Bvc2UsCgkJCQknM8OXNuKGkjHDlzIrMcOXOCsyw5c0JzogWwoJCQkJCTE4LmlvdGEsCgkJCQkJMTguaW90YSwKCQkJCQkxOC5vbmVzCgkJCQldLnRyYW5zcG9zZSwKCQkJCSc0w5cy4oaSMcOXOCc6IFsKCQkJCQk4LmlvdGEsCgkJCQkJOC5pb3RhLAoJCQkJCTgub25lcwoJCQkJXS50cmFuc3Bvc2UsCgkJCQknNcOXMuKGkjHDlzIrMcOXOCc6IFsKCQkJCQkxMC5pb3RhLAoJCQkJCTEwLmlvdGEsCgkJCQkJMTAub25lcwoJCQkJXS50cmFuc3Bvc2UsCgkJCQknNsOXMuKGkjHDlzgrMsOXNCc6IFsKCQkJCQkxMi5pb3RhLAoJCQkJCTEyLmlvdGEsCgkJCQkJMTIub25lcwoJCQkJXS50cmFuc3Bvc2UsCgkJCQknN8OXMuKGkjHDlzgrMsOXNCc6IFsKCQkJCQkxNC5pb3RhLAoJCQkJCTE0LmlvdGEsCgkJCQkJMTQub25lcwoJCQkJXS50cmFuc3Bvc2UsCgkJCQknOMOXMeKGkjHDlzgnOiBbCgkJCQkJOC5pb3RhLAoJCQkJCTguaW90YSwKCQkJCQk4Lm9uZXMKCQkJCV0udHJhbnNwb3NlLAoJCQkJJznDlzLihpIxw5cyKzHDlzgrMsOXNCc6IFsKCQkJCQkxOC5pb3RhLAoJCQkJCTE4LmlvdGEsCgkJCQkJMTgub25lcwoJCQkJXS50cmFuc3Bvc2UsCgkJCQknMTDDlzLihpIxw5cyKzHDlzgrMsOXNCc6IFsKCQkJCQkyMC5pb3RhLAoJCQkJCVsKCQkJCQkJWzEgMl0sCgkJCQkJCVsyIDEwXSArLnggOC5pb3RhLAoJCQkJCQkyICsgWzEgNV0KCQkJCQldLmNhdGVuYXRlLAoJCQkJCTIwLm9uZXMKCQkJCV0udHJhbnNwb3NlLAoJCQkJJzExw5cy4oaSMcOXMisxw5c4KzLDlzQnOiBbCgkJCQkJMjIuaW90YSwKCQkJCQlbCgkJCQkJCVsxIDJdLAoJCQkJCQlbMiAxMF0gKy54IDguaW90YSwKCQkJCQkJMiArIFsxIDUgMyA3XQoJCQkJCV0uY2F0ZW5hdGUsCgkJCQkJMjIub25lcwoJCQkJXS50cmFuc3Bvc2UsCgkJCQknMTLDlzLihpIxw5cyKzHDlzgrMsOXNCc6IFsKCQkJCQkyNC5pb3RhLAoJCQkJCVsKCQkJCQkJWzEgMl0sCgkJCQkJCVsyIDEwXSArLnggOC5pb3RhLAoJCQkJCQkyICsgWzEgNSAzIDcgNCA4XQoJCQkJCV0uY2F0ZW5hdGUsCgkJCQkJMjQub25lcwoJCQkJXS50cmFuc3Bvc2UsCgkJCQknMTPDlzLihpIxw5cyKzHDlzgrMsOXNCc6IFsKCQkJCQkyNi5pb3RhLAoJCQkJCVsKCQkJCQkJWzEgMl0sCgkJCQkJCVsyIDEwXSArLnggOC5pb3RhLAoJCQkJCQkyICsgWzEgNSAzIDcgNCA4IDIgNl0KCQkJCQldLmNhdGVuYXRlLAoJCQkJCTI2Lm9uZXMKCQkJCV0udHJhbnNwb3NlLAoJCQkJJzHDlzgrMsOXNOKGkjHDlzgrMsOXNCc6IFsKCQkJCQkxNi5pb3RhLAoJCQkJCTE2LmlvdGEsCgkJCQkJMTYub25lcwoJCQkJXS50cmFuc3Bvc2UsCgkJCQknMTbDlzLihpIxw5c4KzLDlzQnOiBbCgkJCQkJMzIuaW90YSwKCQkJCQlbCgkJCQkJCVsxIDIgMiAzIDMgNCA0IDUgNSA2IDYgNyA3IDggOCAxXSwKCQkJCQkJWzggMTJdICsueCBbMSAyIDIgNCA0IDMgMyAxXQoJCQkJCV0uY2F0ZW5hdGUsCgkJCQkJMzIub25lcwoJCQkJXS50cmFuc3Bvc2UKCQkJKQoJCX0KCX0=",
  function (_self) {
    return _atIfAbsentPutInPlace_3(
      _cache_1(_self),
      "mixRuleSparseMatrixTable",
      function () {
        let _ones_1 = function (_k) {
          return _List_2(_k, 1n);
        };
        sl.splArityCheck(
          _ones_1,
          1,
          "Initializer: _ones_1",
        );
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
      },
    );
  },
]]);
_declareMethodList_3(["List"], "Mix", [[
  ["lowFrequencySendsSparseMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGxvd0ZyZXF1ZW5jeSA9IHN5c3RlbS5wcmVmZXJlbmNlKAoJCQlbCgkJCQknU2NTeW50aCcKCQkJCSdPdXRwdXRzJwoJCQkJJ01peGVyJwoJCQkJJ0xvd0ZyZXF1ZW5jeScKCQkJXSwKCQkJKCdTZW5kcyc6IFtdLCAnR2Fpbic6IDEuMCkKCQkpOwoJCTEudG9Db2xsZWN0KHNlbGYuc2hhcGUuc3VtKSB7IDppbnB1dCB8CgkJCVsKCQkJCWlucHV0LAoJCQkJbG93RnJlcXVlbmN5WydTZW5kcyddLmF0V3JhcChpbnB1dCksCgkJCQlsb3dGcmVxdWVuY3lbJ0dhaW4nXQoJCQldCgkJfQoJfQ==",
  function (_self) {
    let _lowFrequency = _preference_3(_system, [
      "ScSynth",
      "Outputs",
      "Mixer",
      "LowFrequency",
    ], _Record_1([["Sends", []], ["Gain", 1.0]]));
    return _toCollect_3(1n, _sum_1(_shape_1(_self)), function (_input) {
      return [
        _input,
        _atWrap_2(_at_2(_lowFrequency, "Sends"), _input),
        _at_2(_lowFrequency, "Gain"),
      ];
    });
  },
], [
  ["mix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHJ1bGVUYWJsZSA9IHN5c3RlbS5wcmVmZXJlbmNlKAoJCQlbCgkJCQknU2NTeW50aCcKCQkJCSdPdXRwdXRzJwoJCQkJJ01peGVyJwoJCQkJJ1J1bGVUYWJsZScKCQkJXSwKCQkJW1snMcOXMicsIFsxLCAyXV1dCgkJKTsKCQlsZXQgcnVuTGlzdCA9IHNlbGYuY29sbGVjdChzaXplLzEpLlJ1bkFycmF5OwoJCWxldCBkZXJpdmVkUHJlZml4ID0gcnVuTGlzdC5ydW5MZW5ndGhzQW5kVmFsdWVzQ29sbGVjdCB7IDpydW4gOnZhbHVlIHwKCQkJW3J1bi5wcmludFN0cmluZywgdmFsdWUucHJpbnRTdHJpbmddLnN0cmluZ0ludGVyY2FsYXRlKCfDlycpCgkJfS5zdHJpbmdJbnRlcmNhbGF0ZSgnKycpICsrICfihpInOwoJCS8qIFsnTWl4JywgcnVsZVRhYmxlLCBkZXJpdmVkUHJlZml4XS5wcmludExpbmU7ICovCgkJc2VsZi5taXhCeUF2YWlsYWJsZU5hbWVkUnVsZShkZXJpdmVkUHJlZml4LCBydWxlVGFibGUpCgl9",
  function (_self) {
    let _ruleTable = _preference_3(_system, [
      "ScSynth",
      "Outputs",
      "Mixer",
      "RuleTable",
    ], [["1×2", [1n, 2n]]]);
    let _runList = _RunArray_1(_collect_2(_self, _size_1));
    let _derivedPrefix = _plusSignPlusSign_2(
      _stringIntercalate_2(
        _runLengthsAndValuesCollect_2(_runList, function (_run, _value) {
          return _stringIntercalate_2([
            _printString_1(_run),
            _printString_1(_value),
          ], "×");
        }),
        "+",
      ),
      "→",
    );
    return _mixByAvailableNamedRule_3(_self, _derivedPrefix, _ruleTable);
  },
], [
  ["mixByAvailableNamedRule"],
  ["self", "prefix", "ruleTable"],
  "eyA6c2VsZiA6cHJlZml4IDpydWxlVGFibGUgfAoJCWxldCBzcGFyc2VNYXRyaXhUYWJsZSA9IHN5c3RlbS5taXhSdWxlU3BhcnNlTWF0cml4VGFibGU7CgkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCXJ1bGVUYWJsZS5kbyB7IDplYWNoIHwKCQkJCWxldCBbbmFtZSwgYnVzZXNCeUluZGV4XSA9IGVhY2g7CgkJCQkvKiBbJ21peEJ5QXZhaWxhYmxlTmFtZWRSdWxlJywgZWFjaCwgcHJlZml4XS5wcmludExpbmU7ICovCgkJCQlzcGFyc2VNYXRyaXhUYWJsZS5hdElmUHJlc2VudChwcmVmaXggKysgbmFtZSkgeyA6ZW50cmllcyB8CgkJCQkJbGV0IGlucHV0cyA9IHNlbGYuY2F0ZW5hdGU7CgkJCQkJbGV0IHJlaW5kZXhlZEVudHJpZXMgPSBlbnRyaWVzLmNvbGxlY3QgeyA6ZW50cnkgfAoJCQkJCQlbCgkJCQkJCQllbnRyeS5maXJzdCwKCQkJCQkJCWJ1c2VzQnlJbmRleFtlbnRyeS5zZWNvbmRdLAoJCQkJCQkJZW50cnkudGhpcmQKCQkJCQkJXQoJCQkJCX07CgkJCQkJbGV0IGNoYW5uZWxDb3VudCA9IHJlaW5kZXhlZEVudHJpZXMuY29sbGVjdChzZWNvbmQvMSkubWF4OwoJCQkJCS8qIFsnbWl4QnlBdmFpbGFibGVOYW1lZFJ1bGUnLCBjaGFubmVsQ291bnQsIHNlbGYuc2hhcGUsIHJlaW5kZXhlZEVudHJpZXNdLnByaW50TGluZTsgKi8KCQkJCQlzcGFyc2VNYXRyaXhNaXhlcigKCQkJCQkJY2hhbm5lbENvdW50LAoJCQkJCQlzZWxmLmNhdGVuYXRlLAoJCQkJCQlyZWluZGV4ZWRFbnRyaWVzICsrIHNlbGYubG93RnJlcXVlbmN5U2VuZHNTcGFyc2VNYXRyaXgKCQkJCQkpLnJldHVybgoJCQkJfQoJCQl9OwoJCQlzZWxmLnN1bQoJCX0KCX0=",
  function (_self, _prefix, _ruleTable) {
    let _sparseMatrixTable = _mixRuleSparseMatrixTable_1(_system);
    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _do_2(_ruleTable, function (_each) {
        let __SplVar2 = _assertIsOfSize_2(_each, 2n);
        let _name = _at_2(__SplVar2, 1n);
        let _busesByIndex = _at_2(__SplVar2, 2n);
        return _atIfPresent_3(
          _sparseMatrixTable,
          _plusSignPlusSign_2(_prefix, _name),
          function (_entries) {
            let _inputs = _catenate_1(_self);
            let _reindexedEntries = _collect_2(_entries, function (_entry) {
              return [
                _first_1(_entry),
                _at_2(_busesByIndex, _second_1(_entry)),
                _third_1(_entry),
              ];
            });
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
          },
        );
      });
      return _sum_1(_self);
    });
  },
]]);
_declareMethodList_3(["List"], "Mix", [[
  ["optimisedSum"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuc2l6ZSA+PSA0KS5pZiB7CgkJCWxldCBwcmVmaXggPSBwbHVzKHNlbGZbMV0sIHNlbGZbMl0sIHNlbGZbM10sIHNlbGZbNF0pOwoJCQkoc2VsZi5zaXplID0gNCkuaWYgewoJCQkJcHJlZml4CgkJCX0gewoJCQkJcHJlZml4ICsgb3B0aW1pc2VkU3VtKHNlbGYuY29weUZyb21Ubyg1LCBzZWxmLnNpemUpKQoJCQl9CgkJfSB7CgkJCXNlbGYuc3VtCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_greaterThanSignEqualsSign_2(_size_1(_self), 4n), function () {
      let _prefix = _plus_4(
        _at_2(_self, 1n),
        _at_2(_self, 2n),
        _at_2(_self, 3n),
        _at_2(_self, 4n),
      );
      return _if_3(_equalsSign_2(_size_1(_self), 4n), function () {
        return _prefix;
      }, function () {
        return _plusSign_2(
          _prefix,
          _optimisedSum_1(_copyFromTo_3(_self, 5n, _size_1(_self))),
        );
      });
    }, function () {
      return _sum_1(_self);
    });
  },
], [
  ["splay"],
  ["inList", "spread"],
  "eyA6aW5MaXN0IDpzcHJlYWQgfAoJCWxldCBudW1iZXJPZkNoYW5uZWxzID0gc3lzdGVtLnNjU3ludGgubWFpbk91dHB1dHM7CgkJbGV0IG9yaWVudGF0aW9uID0gc3lzdGVtLnNjU3ludGgubWFpbk9yaWVudGF0aW9uOwoJCSgKCQkJaW5MaXN0LnNpemUgPSBudW1iZXJPZkNoYW5uZWxzICYgewoJCQkJc3ByZWFkLmlzRmxvYXQgJiB7CgkJCQkJc3ByZWFkID0gMQoJCQkJfQoJCQl9CgkJKS5pZiB7CgkJCWluTGlzdAoJCX0gewoJCQkobnVtYmVyT2ZDaGFubmVscyA9IDIpLmlmIHsKCQkJCXNwbGF5Mihpbkxpc3QsIHNwcmVhZCwgMSwgMCwgdHJ1ZSkKCQkJfSB7CgkJCQlzcGxheUF6KG51bWJlck9mQ2hhbm5lbHMsIGluTGlzdCwgc3ByZWFkLCAxLCAyLCAwLCBvcmllbnRhdGlvbiwgdHJ1ZSkKCQkJfQoJCX0KCX0=",
  function (_inList, _spread) {
    let _numberOfChannels = _mainOutputs_1(_scSynth_1(_system));
    let _orientation = _mainOrientation_1(_scSynth_1(_system));
    return _if_3(
      _ampersand_2(
        _equalsSign_2(_size_1(_inList), _numberOfChannels),
        function () {
          return _ampersand_2(_isFloat_1(_spread), function () {
            return _equalsSign_2(_spread, 1n);
          });
        },
      ),
      function () {
        return _inList;
      },
      function () {
        return _if_3(_equalsSign_2(_numberOfChannels, 2n), function () {
          return _splay2_5(_inList, _spread, 1n, 0n, true);
        }, function () {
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
        });
      },
    );
  },
], [
  ["splay"],
  ["inList"],
  "eyA6aW5MaXN0IHwKCQlzcGxheShpbkxpc3QsIDEpCgl9",
  function (_inList) {
    return _splay_2(_inList, 1n);
  },
]]);
_declareMethodList_3(["Ugen", "List"], "Mix", [[
  ["eqPan"],
  ["input", "position"],
  "eyA6aW5wdXQgOnBvc2l0aW9uIHwKCQlsZXQgbnVtYmVyT2ZDaGFubmVscyA9IHN5c3RlbS5zY1N5bnRoLm1haW5PdXRwdXRzOwoJCWxldCBvcmllbnRhdGlvbiA9IHN5c3RlbS5zY1N5bnRoLm1haW5PcmllbnRhdGlvbjsKCQkobnVtYmVyT2ZDaGFubmVscyA9IDIpLmlmIHsKCQkJZXFQYW4yKGlucHV0LCBwb3NpdGlvbikKCQl9IHsKCQkJcGFuQXoobnVtYmVyT2ZDaGFubmVscywgaW5wdXQsIHBvc2l0aW9uLCAxLCAyLCBvcmllbnRhdGlvbikKCQl9Cgl9",
  function (_input, _position) {
    let _numberOfChannels = _mainOutputs_1(_scSynth_1(_system));
    let _orientation = _mainOrientation_1(_scSynth_1(_system));
    return _if_3(_equalsSign_2(_numberOfChannels, 2n), function () {
      return _eqPan2_2(_input, _position);
    }, function () {
      return _panAz_6(
        _numberOfChannels,
        _input,
        _position,
        1n,
        2n,
        _orientation,
      );
    });
  },
]]);
