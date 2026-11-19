sl.addType(
  false,
  "Bitmap",
  "Bitmap",
  ["@Object"],
  ["bitMatrix", "scale"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Bitmap",
);

sl.addMethodToExistingType(
  "Bitmap",
  "Bitmap",
  "drawing",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "Bitmap",
  "Bitmap",
  "encodePbm",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _bitMatrix = _bitMatrix_1(_self);
    let _scale = _scale_1(_self);
    let __SplVar1 = _assertIsOfSize_2(_shape_1(_bitMatrix), 2n);
    let _rowCount = _at_2(__SplVar1, 1n);
    let _columnCount = _at_2(__SplVar1, 2n);
    let _header = [
      "P1",
      _format_2("% %", [
        _asterisk_2(_columnCount, _scale),
        _asterisk_2(_rowCount, _scale),
      ]),
    ];
    let _rows = _collect_2(
      _bitMatrix,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _unwords_1(
          _collect_2(
            _each,
            sl.annotateFunction(function (_item) {
              /* Statements */
              return _unwords_1(
                _List_2(_scale, _integerString_1(_boole_1(_item))),
              );
            }, ["item"]),
          ),
        );
      }, ["each"]),
    );
    return _unlines_1(
      _plusSignPlusSign_2(_header, _replicate_2(_rows, _scale)),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet bitMatrix = self.bitMatrix;\n\t\tlet scale = self.scale;\n\t\tlet [rowCount, columnCount] = bitMatrix.shape;\n\t\tlet header = [\n\t\t\t'P1',\n\t\t\t'% %'.format([columnCount * scale, rowCount * scale])\n\t\t];\n\t\tlet rows = bitMatrix.collect { :each |\n\t\t\teach.collect { :item |\n\t\t\t\tList(scale, item.boole.integerString).unwords\n\t\t\t}.unwords\n\t\t};\n\t\t(header ++ (rows.replicate(scale))).unlines\n\t}",
);

sl.addMethodToExistingType(
  "Bitmap",
  "Bitmap",
  "height",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_bitMatrix_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.bitMatrix.size\n\t}",
);

sl.addMethodToExistingType(
  "Bitmap",
  "Bitmap",
  "show",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _pngFileName = "/tmp/bitmap.png";
    _writePng_2(_self, _pngFileName);
    return _systemCommand_3(_system, "chromium", [_pngFileName]);
  }, ["self"]),
  "{ :self |\n\t\tlet pngFileName = '/tmp/bitmap.png';\n\t\tself.writePng(pngFileName);\n\t\tsystem.systemCommand('chromium', [pngFileName])\n\t}",
);

sl.addMethodToExistingType(
  "Bitmap",
  "Bitmap",
  "width",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_first_1(_bitMatrix_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\tself.bitMatrix.first.size\n\t}",
);

sl.addMethodToExistingType(
  "Bitmap",
  "Bitmap",
  "writePbm",
  ["self", "fileName"],
  sl.annotateFunction(function (_self, _fileName) {
    /* Statements */
    return _writeTextFile_3(_system, _fileName, _encodePbm_1(_self));
  }, ["self", "fileName"]),
  "{ :self :fileName |\n\t\tsystem.writeTextFile(\n\t\t\tfileName,\n\t\t\tself.encodePbm\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Bitmap",
  "Bitmap",
  "writePng",
  ["self", "fileName"],
  sl.annotateFunction(function (_self, _fileName) {
    /* Statements */
    let _pbmFileName = "/tmp/bitmap.pbm";
    _writeTextFile_3(_system, _pbmFileName, _encodePbm_1(_self));
    return _systemCommand_3(_system, "convert", [
      _pbmFileName,
      "-transparent",
      "white",
      "-strip",
      _fileName,
    ]);
  }, ["self", "fileName"]),
  "{ :self :fileName |\n\t\tlet pbmFileName = '/tmp/bitmap.pbm';\n\t\tsystem.writeTextFile(\n\t\t\tpbmFileName,\n\t\t\tself.encodePbm\n\t\t);\n\t\tsystem.systemCommand(\n\t\t\t'convert',\n\t\t\t[\n\t\t\t\tpbmFileName,\n\t\t\t\t'-transparent',\n\t\t\t\t'white',\n\t\t\t\t'-strip',\n\t\t\t\tfileName\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Bitmap",
  "Bitmap",
  ["self", "scale"],
  sl.annotateFunction(function (_self, _scale) {
    /* Statements */
    return _if_3(
      _isMatrix_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _initializeSlots_3(_newBitmap_0(), _self, _scale);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Bitmap: not matrix");
      }, []),
    );
  }, ["self", "scale"]),
  "{ :self :scale |\n\t\tself.isMatrix.if {\n\t\t\tnewBitmap().initializeSlots(self, scale)\n\t\t} {\n\t\t\tself.error('Bitmap: not matrix')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Bitmap",
  "Bitmap",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Bitmap_2(_self, 1n);
  }, ["self"]),
  "{ :self |\n\t\tBitmap(self, 1L)\n\t}",
);
