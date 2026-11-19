sl.extendTypeOrTraitWithMethod(
  "RatioTuning",
  "ScalaJiTuningBrowser",
  "htmlView",
  ["self"],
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
  "{ :self |\n\t\tlet ratios = self.ratios;\n\t\tlet primesVector = self.tuningLatticeDerivedPrimesVector([3 5 7 11 13 17 19 23]);\n\t\tlet div = 'div'.createElement;\n\t\tlet overviewTable = Table(\n\t\t\t[\n\t\t\t\t['Size', self.size.printString],\n\t\t\t\t['Limit', self.primeLimit.printString],\n\t\t\t\t['Description', self.description],\n\t\t\t\t['Octave', self.octave.printString],\n\t\t\t\t['Primes', self.tuningLatticePrimes(false).printString]\n\t\t\t]\n\t\t);\n\t\tlet tuningTable = Table(\n\t\t\t[\n\t\t\t\t[1 .. self.size],\n\t\t\t\tratios,\n\t\t\t\tratios.collect { :each |\n\t\t\t\t\tprimesVector.ifNil {\n\t\t\t\t\t\t'*'\n\t\t\t\t\t} {\n\t\t\t\t\t\teach.tuningLatticeVectorString(primesVector)\n\t\t\t\t\t}\n\t\t\t\t},\n\t\t\t\tself.cents.round,\n\t\t\t\tself.integers\n\t\t\t].transpose\n\t\t);\n\t\tdiv.appendChildren(\n\t\t\t[\n\t\t\t\tsystem.window.document.parseHtml(overviewTable.htmlString),\n\t\t\t\tprimesVector.ifNil {\n\t\t\t\t\t'No drawing'.TextParagraph\n\t\t\t\t} {\n\t\t\t\t\tself.tuningLatticeDrawing(\n\t\t\t\t\t\tprimesVector,\n\t\t\t\t\t\t1.gradyTuningLatticeCoordinates\n\t\t\t\t\t)\n\t\t\t\t},\n\t\t\t\tsystem.window.document.parseHtml(tuningTable.htmlString)\n\t\t\t]\n\t\t);\n\t\tdiv\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "RatioTuning",
  "ScalaJiTuningBrowser",
  "tuningLatticeDrawing",
  ["self", "primes", "unitVector"],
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
  "{ :self :primes :unitVector |\n\t\tself.tuningLatticeGraph(\n\t\t\tprimes,\n\t\t\tunitVector\n\t\t).asSvgElement(\n\t\t\t1,\n\t\t\t{ :each | each * 80 }\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "SmallKansas",
  "ScalaJiTuningBrowser",
  "ScalaJiTuningBrowser",
  ["self", "jiTunings"],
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
              _selectedSize = _parseSmallInteger_2(_at_2(_path, 1n), 10n);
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
                _printString_1,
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
              _selectedLimit = _parseSmallInteger_2(_at_2(_path, 2n), 10n);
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
  "{ :self :jiTunings |\n\t\tlet sizes = jiTunings.collect(size/1).values.copyWithoutIdenticalElements.sort.collect(printString/1);\n\t\tlet selectedSize = nil;\n\t\tlet selectedLimit = nil;\n\t\tself.ColumnBrowser('Scala Ji Tuning Browser', 'text/html', false, true, [1, 1, 4], nil, nil) { :browser :path |\n\t\t\tpath.size.caseOf(\n\t\t\t\t[\n\t\t\t\t\t0 -> {\n\t\t\t\t\t\tbrowser.setStatus('Size/Limit/Name');\n\t\t\t\t\t\tsizes\n\t\t\t\t\t},\n\t\t\t\t\t1 -> {\n\t\t\t\t\t\tbrowser.setStatus('Size = ' ++ path[1]);\n\t\t\t\t\t\tselectedSize := path[1].parseSmallInteger(10);\n\t\t\t\t\t\tjiTunings.select { :each |\n\t\t\t\t\t\t\teach.size = selectedSize\n\t\t\t\t\t\t}.collect { :each |\n\t\t\t\t\t\t\teach.primeLimit\n\t\t\t\t\t\t}.values\n\t\t\t\t\t\t.copyWithoutIdenticalElements\n\t\t\t\t\t\t.sort\n\t\t\t\t\t\t.collect(printString/1)\n\t\t\t\t\t},\n\t\t\t\t\t2 -> {\n\t\t\t\t\t\tbrowser.setStatus(\n\t\t\t\t\t\t\t[\n\t\t\t\t\t\t\t\t'Size = ', path[1], ', ',\n\t\t\t\t\t\t\t\t'Limit = ', path[2]\n\t\t\t\t\t\t\t].stringJoin\n\t\t\t\t\t\t);\n\t\t\t\t\t\tselectedLimit := path[2].parseSmallInteger(10);\n\t\t\t\t\t\tjiTunings.select { :each |\n\t\t\t\t\t\t\teach.size = selectedSize & {\n\t\t\t\t\t\t\t\teach.primeLimit = selectedLimit\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t}.indices\n\t\t\t\t\t},\n\t\t\t\t\t3 -> {\n\t\t\t\t\t\tlet jiTuning = jiTunings[path[3]];\n\t\t\t\t\t\tbrowser.setStatus(jiTuning.description);\n\t\t\t\t\t\tjiTuning.htmlView.outerHtml\n\t\t\t\t\t}\n\t\t\t\t]\n\t\t\t)\n\t\t}\n\t}",
);

sl.addType(
  false,
  "ScalaJiTuningBrowser",
  "ScalaJiTuningBrowser",
  ["@Object", "@SmallKansan"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "ScalaJiTuningBrowser",
);

sl.copyTraitMethodsToType(
  "@SmallKansan",
  "ScalaJiTuningBrowser",
);

sl.addMethodToExistingType(
  "ScalaJiTuningBrowser",
  "ScalaJiTuningBrowser",
  "openIn",
  ["self", "smallKansas", "event"],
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
  "{ :self :smallKansas :event |\n\t\tsystem.awaitLibraryItem(\n\t\t\t'ScalaTuningArchive'\n\t\t) {\n\t\t\tlet tuningList = system.scalaRationalTuningArchive;\n\t\t\tsmallKansas.addFrame(\n\t\t\t\tsmallKansas.ScalaJiTuningBrowser(tuningList),\n\t\t\t\tevent\n\t\t\t)\n\t\t}\n\t}",
);
