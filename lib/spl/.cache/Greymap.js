sl.addType(
  false,
  "Greymap",
  "Greymap",
  ["@Object"],
  ["greyMatrix"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Greymap",
);

sl.addMethodToExistingType(
  "Greymap",
  "Greymap",
  "drawing",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "Greymap",
  "Greymap",
  "encodePgm",
  ["self", "maxDepth"],
  sl.annotateFunction(function (_self, _maxDepth) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_shape_1(_greyMatrix_1(_self)), 2n);
    let _rowCount = _at_2(__SplVar1, 1n);
    let _columnCount = _at_2(__SplVar1, 2n);
    let _header = [
      "P2",
      _format_2("% %", [_columnCount, _rowCount]),
      _integerString_1(_maxDepth),
    ];
    let _rows = _collect_2(
      _greyMatrix_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _unwords_1(
          _collect_2(
            _each,
            sl.annotateFunction(function (_level) {
              /* Statements */
              return _if_3(
                _isBetween_3(_level, 0n, 1n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _integerString_1(
                    _round_1(_asterisk_2(_level, _maxDepth)),
                  );
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _error_2(_self, "encodePgm: not (0,1) matrix");
                }, []),
              );
            }, ["level"]),
          ),
        );
      }, ["each"]),
    );
    return _unlines_1(_plusSignPlusSign_2(_header, _rows));
  }, ["self", "maxDepth"]),
  "{ :self :maxDepth |\n\t\tlet [rowCount, columnCount] = self.greyMatrix.shape;\n\t\tlet header = [\n\t\t\t'P2',\n\t\t\t'% %'.format([columnCount, rowCount]),\n\t\t\tmaxDepth.integerString\n\t\t];\n\t\tlet rows = self.greyMatrix.collect { :each |\n\t\t\teach.collect { :level |\n\t\t\t\tlevel.isBetween(0, 1).if {\n\t\t\t\t\t(level * maxDepth).round.integerString\n\t\t\t\t} {\n\t\t\t\t\tself.error('encodePgm: not (0,1) matrix')\n\t\t\t\t}\n\t\t\t}.unwords\n\t\t};\n\t\t(header ++ rows).unlines\n\t}",
);

sl.addMethodToExistingType(
  "Greymap",
  "Greymap",
  "height",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _numberOfRows_1(_greyMatrix_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.greyMatrix.numberOfRows\n\t}",
);

sl.addMethodToExistingType(
  "Greymap",
  "Greymap",
  "show",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _pngFileName = "/tmp/greymap.png";
    _writePng_2(_self, _pngFileName);
    return _systemCommand_3(_system, "chromium", [_pngFileName]);
  }, ["self"]),
  "{ :self |\n\t\tlet pngFileName = '/tmp/greymap.png';\n\t\tself.writePng(pngFileName);\n\t\tsystem.systemCommand('chromium', [pngFileName])\n\t}",
);

sl.addMethodToExistingType(
  "Greymap",
  "Greymap",
  "width",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _numberOfColumns_1(_greyMatrix_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.greyMatrix.numberOfColumns\n\t}",
);

sl.addMethodToExistingType(
  "Greymap",
  "Greymap",
  "writePgm",
  ["self", "fileName"],
  sl.annotateFunction(function (_self, _fileName) {
    /* Statements */
    return _writeTextFile_3(_system, _fileName, _encodePgm_2(_self, 255n));
  }, ["self", "fileName"]),
  "{ :self :fileName |\n\t\tsystem.writeTextFile(\n\t\t\tfileName,\n\t\t\tself.encodePgm(255)\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Greymap",
  "Greymap",
  "writePng",
  ["self", "fileName"],
  sl.annotateFunction(function (_self, _fileName) {
    /* Statements */
    let _pgmFileName = "/tmp/greymap.pgm";
    _writePgm_2(_self, _pgmFileName);
    return _systemCommand_3(_system, "convert", [
      _pgmFileName,
      "-transparent",
      "white",
      "-strip",
      _fileName,
    ]);
  }, ["self", "fileName"]),
  "{ :self :fileName |\n\t\tlet pgmFileName = '/tmp/greymap.pgm';\n\t\tself.writePgm(pgmFileName);\n\t\tsystem.systemCommand('convert', [pgmFileName, '-transparent', 'white', '-strip', fileName])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Greymap",
  "Greymap",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isMatrix_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _initializeSlots_2(_newGreymap_0(), _self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Greymap: not matrix");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isMatrix.if {\n\t\t\tnewGreymap().initializeSlots(self)\n\t\t} {\n\t\t\tself.error('Greymap: not matrix')\n\t\t}\n\t}",
);
