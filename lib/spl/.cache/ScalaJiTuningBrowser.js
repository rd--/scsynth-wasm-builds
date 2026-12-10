_declareMethodList_3(["RatioTuning"], "ScalaJiTuningBrowser", [[
  ["htmlView"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHJhdGlvcyA9IHNlbGYucmF0aW9zOwoJCWxldCBwcmltZXNWZWN0b3IgPSBzZWxmLnR1bmluZ0xhdHRpY2VEZXJpdmVkUHJpbWVzVmVjdG9yKFszIDUgNyAxMSAxMyAxNyAxOSAyM10pOwoJCWxldCBkaXYgPSAnZGl2Jy5jcmVhdGVFbGVtZW50OwoJCWxldCBvdmVydmlld1RhYmxlID0gVGFibGUoCgkJCVsKCQkJCVsnU2l6ZScsIHNlbGYuc2l6ZS5wcmludFN0cmluZ10sCgkJCQlbJ0xpbWl0Jywgc2VsZi5wcmltZUxpbWl0LnByaW50U3RyaW5nXSwKCQkJCVsnRGVzY3JpcHRpb24nLCBzZWxmLmRlc2NyaXB0aW9uXSwKCQkJCVsnT2N0YXZlJywgc2VsZi5vY3RhdmUucHJpbnRTdHJpbmddLAoJCQkJWydQcmltZXMnLCBzZWxmLnR1bmluZ0xhdHRpY2VQcmltZXMoZmFsc2UpLnByaW50U3RyaW5nXQoJCQldCgkJKTsKCQlsZXQgdHVuaW5nVGFibGUgPSBUYWJsZSgKCQkJWwoJCQkJWzEgLi4gc2VsZi5zaXplXSwKCQkJCXJhdGlvcywKCQkJCXJhdGlvcy5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJCXByaW1lc1ZlY3Rvci5pZk5pbCB7CgkJCQkJCScqJwoJCQkJCX0gewoJCQkJCQllYWNoLnR1bmluZ0xhdHRpY2VWZWN0b3JTdHJpbmcocHJpbWVzVmVjdG9yKQoJCQkJCX0KCQkJCX0sCgkJCQlzZWxmLmNlbnRzLnJvdW5kLAoJCQkJc2VsZi5pbnRlZ2VycwoJCQldLnRyYW5zcG9zZQoJCSk7CgkJZGl2LmFwcGVuZENoaWxkcmVuKAoJCQlbCgkJCQlzeXN0ZW0ud2luZG93LmRvY3VtZW50LnBhcnNlSHRtbChvdmVydmlld1RhYmxlLmh0bWxTdHJpbmcpLAoJCQkJcHJpbWVzVmVjdG9yLmlmTmlsIHsKCQkJCQknTm8gZHJhd2luZycuVGV4dFBhcmFncmFwaAoJCQkJfSB7CgkJCQkJc2VsZi50dW5pbmdMYXR0aWNlRHJhd2luZygKCQkJCQkJcHJpbWVzVmVjdG9yLAoJCQkJCQkxLmdyYWR5VHVuaW5nTGF0dGljZUNvb3JkaW5hdGVzCgkJCQkJKQoJCQkJfSwKCQkJCXN5c3RlbS53aW5kb3cuZG9jdW1lbnQucGFyc2VIdG1sKHR1bmluZ1RhYmxlLmh0bWxTdHJpbmcpCgkJCV0KCQkpOwoJCWRpdgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _ratios = _ratios_1(_self);
    let _primesVector = _tuningLatticeDerivedPrimesVector_2(_self, [
      3n,
      5n,
      7n,
      11n,
      13n,
      17n,
      19n,
      23n,
    ]);
    let _div = _createElement_1("div");
    let _overviewTable = _Table_1([
      ["Size", _printString_1(_size_1(_self))],
      ["Limit", _printString_1(_primeLimit_1(_self))],
      ["Description", _description_1(_self)],
      ["Octave", _printString_1(_octave_1(_self))],
      ["Primes", _printString_1(_tuningLatticePrimes_2(_self, false))],
    ]);
    let _tuningTable = _Table_1(
      _transpose_1([
        _listRange_2(1n, _size_1(_self)),
        _ratios,
        _collect_2(
          _ratios,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _ifNil_3(
              _primesVector,
              sl.annotateFunction(function () {
                /* Statements */
                return "*";
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _tuningLatticeVectorString_2(_each, _primesVector);
              }, []),
            );
          }, ["each"]),
        ),
        _round_1(_cents_1(_self)),
        _integers_1(_self),
      ]),
    );
    _appendChildren_2(_div, [
      _parseHtml_2(
        _document_1(_window_1(_system)),
        _htmlString_1(_overviewTable),
      ),
      _ifNil_3(
        _primesVector,
        sl.annotateFunction(function () {
          /* Statements */
          return _TextParagraph_1("No drawing");
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _tuningLatticeDrawing_3(
            _self,
            _primesVector,
            _gradyTuningLatticeCoordinates_1(1n),
          );
        }, []),
      ),
      _parseHtml_2(
        _document_1(_window_1(_system)),
        _htmlString_1(_tuningTable),
      ),
    ]);
    return _div;
  }, ["self"]),
], [
  ["tuningLatticeDrawing"],
  ["self", "primes", "unitVector"],
  "eyA6c2VsZiA6cHJpbWVzIDp1bml0VmVjdG9yIHwKCQlzZWxmLnR1bmluZ0xhdHRpY2VHcmFwaCgKCQkJcHJpbWVzLAoJCQl1bml0VmVjdG9yCgkJKS5hc1N2Z0VsZW1lbnQoCgkJCTEsCgkJCXsgOmVhY2ggfCBlYWNoICogODAgfQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _primes, _unitVector) {
    /* Statements */
    return _asSvgElement_3(
      _tuningLatticeGraph_3(_self, _primes, _unitVector),
      1n,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _asterisk_2(_each, 80n);
      }, ["each"]),
    );
  }, ["self", "primes", "unitVector"]),
]]);
_declareMethodList_3(["SmallKansas"], "ScalaJiTuningBrowser", [[
  ["ScalaJiTuningBrowser"],
  ["self", "jiTunings"],
  "eyA6c2VsZiA6amlUdW5pbmdzIHwKCQlsZXQgc2l6ZXMgPSBqaVR1bmluZ3MuY29sbGVjdChzaXplLzEpLnZhbHVlcy5jb3B5V2l0aG91dElkZW50aWNhbEVsZW1lbnRzLnNvcnQuY29sbGVjdChwcmludFN0cmluZy8xKTsKCQlsZXQgc2VsZWN0ZWRTaXplID0gbmlsOwoJCWxldCBzZWxlY3RlZExpbWl0ID0gbmlsOwoJCXNlbGYuQ29sdW1uQnJvd3NlcignU2NhbGEgSmkgVHVuaW5nIEJyb3dzZXInLCAndGV4dC9odG1sJywgZmFsc2UsIHRydWUsIFsxLCAxLCA0XSwgbmlsLCBuaWwpIHsgOmJyb3dzZXIgOnBhdGggfAoJCQlwYXRoLnNpemUuY2FzZU9mKAoJCQkJWwoJCQkJCTBMIC0+IHsKCQkJCQkJYnJvd3Nlci5zZXRTdGF0dXMoJ1NpemUvTGltaXQvTmFtZScpOwoJCQkJCQlzaXplcwoJCQkJCX0sCgkJCQkJMUwgLT4gewoJCQkJCQlicm93c2VyLnNldFN0YXR1cygnU2l6ZSA9ICcgKysgcGF0aFsxTF0pOwoJCQkJCQlzZWxlY3RlZFNpemUgOj0gcGF0aFsxTF0ucGFyc2VEZWNpbWFsSW50ZWdlcjsKCQkJCQkJamlUdW5pbmdzLnNlbGVjdCB7IDplYWNoIHwKCQkJCQkJCWVhY2guc2l6ZSA9IHNlbGVjdGVkU2l6ZQoJCQkJCQl9LmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQkJCQllYWNoLnByaW1lTGltaXQKCQkJCQkJfS52YWx1ZXMKCQkJCQkJLmNvcHlXaXRob3V0SWRlbnRpY2FsRWxlbWVudHMKCQkJCQkJLnNvcnQKCQkJCQkJLmNvbGxlY3QoaW50ZWdlclN0cmluZy8xKQoJCQkJCX0sCgkJCQkJMkwgLT4gewoJCQkJCQlicm93c2VyLnNldFN0YXR1cygKCQkJCQkJCVsKCQkJCQkJCQknU2l6ZSA9ICcsIHBhdGhbMUxdLCAnLCAnLAoJCQkJCQkJCSdMaW1pdCA9ICcsIHBhdGhbMkxdCgkJCQkJCQldLnN0cmluZ0pvaW4KCQkJCQkJKTsKCQkJCQkJc2VsZWN0ZWRMaW1pdCA6PSBwYXRoWzJMXS5wYXJzZURlY2ltYWxJbnRlZ2VyOwoJCQkJCQlqaVR1bmluZ3Muc2VsZWN0IHsgOmVhY2ggfAoJCQkJCQkJZWFjaC5zaXplID0gc2VsZWN0ZWRTaXplICYgewoJCQkJCQkJCWVhY2gucHJpbWVMaW1pdCA9IHNlbGVjdGVkTGltaXQKCQkJCQkJCX0KCQkJCQkJfS5pbmRpY2VzCgkJCQkJfSwKCQkJCQkzTCAtPiB7CgkJCQkJCWxldCBqaVR1bmluZyA9IGppVHVuaW5nc1twYXRoWzNMXV07CgkJCQkJCWJyb3dzZXIuc2V0U3RhdHVzKGppVHVuaW5nLmRlc2NyaXB0aW9uKTsKCQkJCQkJamlUdW5pbmcuaHRtbFZpZXcub3V0ZXJIdG1sCgkJCQkJfQoJCQkJXQoJCQkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _jiTunings) {
    /* Statements */
    let _sizes = _collect_2(
      _sort_1(
        _copyWithoutIdenticalElements_1(
          _values_1(_collect_2(_jiTunings, _size_1)),
        ),
      ),
      _printString_1,
    );
    let _selectedSize = null;
    let _selectedLimit = null;
    return _ColumnBrowser_9(
      _self,
      "Scala Ji Tuning Browser",
      "text/html",
      false,
      true,
      [1n, 1n, 4n],
      null,
      null,
      sl.annotateFunction(function (_browser, _path) {
        /* Statements */
        return _caseOf_2(_size_1(_path), [
          _hyphenMinusGreaterThanSign_2(
            0n,
            sl.annotateFunction(function () {
              /* Statements */
              _setStatus_2(_browser, "Size/Limit/Name");
              return _sizes;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            1n,
            sl.annotateFunction(function () {
              /* Statements */
              _setStatus_2(
                _browser,
                _plusSignPlusSign_2("Size = ", _at_2(_path, 1n)),
              );
              _selectedSize = _parseDecimalInteger_1(_at_2(_path, 1n));
              return _collect_2(
                _sort_1(
                  _copyWithoutIdenticalElements_1(
                    _values_1(
                      _collect_2(
                        _select_2(
                          _jiTunings,
                          sl.annotateFunction(function (_each) {
                            /* Statements */
                            return _equalsSign_2(_size_1(_each), _selectedSize);
                          }, ["each"]),
                        ),
                        sl.annotateFunction(function (_each) {
                          /* Statements */
                          return _primeLimit_1(_each);
                        }, ["each"]),
                      ),
                    ),
                  ),
                ),
                _integerString_1,
              );
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            2n,
            sl.annotateFunction(function () {
              /* Statements */
              _setStatus_2(
                _browser,
                _stringJoin_1([
                  "Size = ",
                  _at_2(_path, 1n),
                  ", ",
                  "Limit = ",
                  _at_2(_path, 2n),
                ]),
              );
              _selectedLimit = _parseDecimalInteger_1(_at_2(_path, 2n));
              return _indices_1(
                _select_2(
                  _jiTunings,
                  sl.annotateFunction(function (_each) {
                    /* Statements */
                    return _ampersand_2(
                      _equalsSign_2(_size_1(_each), _selectedSize),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _equalsSign_2(
                          _primeLimit_1(_each),
                          _selectedLimit,
                        );
                      }, []),
                    );
                  }, ["each"]),
                ),
              );
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            3n,
            sl.annotateFunction(function () {
              /* Statements */
              let _jiTuning = _at_2(_jiTunings, _at_2(_path, 3n));
              _setStatus_2(_browser, _description_1(_jiTuning));
              return _outerHtml_1(_htmlView_1(_jiTuning));
            }, []),
          ),
        ]);
      }, ["browser", "path"]),
    );
  }, ["self", "jiTunings"]),
]]);
_declareType_6(
  "ScalaJiTuningBrowser",
  false,
  "ScalaJiTuningBrowser",
  ["@Object", "@SmallKansan"],
  [],
  null,
);
_declareMethodList_3(["ScalaJiTuningBrowser"], "ScalaJiTuningBrowser", [[
  ["openIn"],
  ["self", "smallKansas", "event"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgOmV2ZW50IHwKCQlzeXN0ZW0uYXdhaXRMaWJyYXJ5SXRlbSgKCQkJJ1NjYWxhVHVuaW5nQXJjaGl2ZScKCQkpIHsKCQkJbGV0IHR1bmluZ0xpc3QgPSBzeXN0ZW0uc2NhbGFSYXRpb25hbFR1bmluZ0FyY2hpdmU7CgkJCXNtYWxsS2Fuc2FzLmFkZEZyYW1lKAoJCQkJc21hbGxLYW5zYXMuU2NhbGFKaVR1bmluZ0Jyb3dzZXIodHVuaW5nTGlzdCksCgkJCQlldmVudAoJCQkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _smallKansas, _event) {
    /* Statements */
    return _awaitLibraryItem_3(
      _system,
      "ScalaTuningArchive",
      sl.annotateFunction(function () {
        /* Statements */
        let _tuningList = _scalaRationalTuningArchive_1(_system);
        return _addFrame_3(
          _smallKansas,
          _ScalaJiTuningBrowser_2(_smallKansas, _tuningList),
          _event,
        );
      }, []),
    );
  }, ["self", "smallKansas", "event"]),
]]);
