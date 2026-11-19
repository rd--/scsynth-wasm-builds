/*  Requires: Rectangle  */

sl.addType(
  false,
  "Svg",
  "Svg",
  ["@Object"],
  ["svgString"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Svg",
);

sl.addMethodToExistingType(
  "Svg",
  "Svg",
  "drawing",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "Svg",
  "Svg",
  "show",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _fileName = "/tmp/svgImage.svg";
    _writeSvg_2(_self, _fileName);
    return _systemCommand_3(_system, "chromium", [_fileName]);
  }, ["self"]),
  "{ :self |\n\t\tlet fileName = '/tmp/svgImage.svg';\n\t\tself.writeSvg(fileName);\n\t\tsystem.systemCommand('chromium', [fileName])\n\t}",
);

sl.addMethodToExistingType(
  "Svg",
  "Svg",
  "writeSvg",
  ["self", "fileName"],
  sl.annotateFunction(function (_self, _fileName) {
    /* Statements */
    return _writeTextFile_3(_system, _fileName, _svgString_1(_self));
  }, ["self", "fileName"]),
  "{ :self :fileName |\n\t\tsystem.writeTextFile(\n\t\t\tfileName,\n\t\t\tself.svgString\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Svg",
  "Svg",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_2(_newSvg_0(), _self);
  }, ["self"]),
  "{ :self |\n\t\tnewSvg().initializeSlots(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Svg",
  "asSvgPointList",
  ["self", "options"],
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    let _precision = _at_2(_options, "precision");
    return _unwords_1(_collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_each, 2n);
        let _x = _at_2(__SplVar1, 1n);
        let _y = _at_2(__SplVar1, 2n);
        return _format_2("%,%", [
          _decimalStringToScale_2(_x, _precision),
          _decimalStringToScale_2(_y, _precision),
        ]);
      }, ["each"]),
    ));
  }, ["self", "options"]),
  "{ :self :options |\n\t\tlet precision = options['precision'];\n\t\tself.collect { :each |\n\t\t\tlet [x, y] = each;\n\t\t\t'%,%'.format(\n\t\t\t\t[\n\t\t\t\t\tx.decimalStringToScale(precision),\n\t\t\t\t\ty.decimalStringToScale(precision)\n\t\t\t\t]\n\t\t\t)\n\t\t}.unwords\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Svg",
  "joinSvg",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _stringList = _flatten_1(_self);
    return _if_3(
      _anySatisfy_2(
        _stringList,
        sl.annotateFunction(function (_x) {
          /* Statements */
          return _not_1(_isString_1(_x));
        }, ["x"]),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "invalid input");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _nonEmptyStringList = _reject_2(_stringList, _isEmpty_1);
        return _Svg_1(_unlines_1(_nonEmptyStringList));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet stringList = self.flatten;\n\t\tstringList.anySatisfy { :x |\n\t\t\tx.isString.not\n\t\t}.if {\n\t\t\tself.error('invalid input')\n\t\t} {\n\t\t\tlet nonEmptyStringList = stringList.reject(isEmpty/1);\n\t\t\tnonEmptyStringList.unlines.Svg\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Rectangle",
  "Svg",
  "asSvgViewBox",
  ["self", "options"],
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    let _precision = _at_2(_options, "precision");
    let _margin = _at_2(_options, "margin");
    return _unwords_1(
      _collect_2(
        [
          _hyphenMinus_2(_at_2(_lowerLeft_1(_self), 1n), _margin),
          _hyphenMinus_2(_at_2(_lowerLeft_1(_self), 2n), _margin),
          _plusSign_2(_width_1(_self), _asterisk_2(_margin, 2n)),
          _plusSign_2(_height_1(_self), _asterisk_2(_margin, 2n)),
        ],
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _decimalStringToScale_2(_each, _precision);
        }, ["each"]),
      ),
    );
  }, ["self", "options"]),
  "{ :self :options |\n\t\tlet precision = options['precision'];\n\t\tlet margin = options['margin'];\n\t\t[\n\t\t\tself.lowerLeft[1] - margin,\n\t\t\tself.lowerLeft[2] - margin,\n\t\t\tself.width + (margin * 2),\n\t\t\tself.height + (margin * 2)\n\t\t].collect { :each |\n\t\t\teach.decimalStringToScale(precision)\n\t\t}.unwords\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "Svg",
  "scaledSvgFragments",
  ["self/1", "height", "boundingCoordinates"],
  sl.annotateFunction(function (_self_1, _height, _boundingCoordinates) {
    sl.splArityCheck(
      _self_1,
      1,
      "Block definition: _self_1, _height, _boundingCoordinates",
    ); /* Statements */
    let _actualBoundingBox = _Rectangle_1(_boundingCoordinates);
    let _boundingBox = _if_3(
      _isZero_1(_height_1(_actualBoundingBox)),
      sl.annotateFunction(function () {
        /* Statements */
        return _Rectangle_2(_lowerLeft_1(_actualBoundingBox), [
          _right_1(_actualBoundingBox),
          _plusSign_2(_lower_1(_actualBoundingBox), 1n),
        ]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _actualBoundingBox;
      }, []),
    );
    let _yRange = _height_1(_boundingBox);
    let _precision = _max_2(
      _hyphenMinus_2(3n, _round_1(_log10_1(_yRange))),
      0n,
    );
    let _scaleFactor = _solidus_2(_height, _height_1(_boundingBox));
    let _scaledBoundingBox = _Rectangle_2(
      _asterisk_2(_lowerLeft_1(_boundingBox), _scaleFactor),
      _asterisk_2(_upperRight_1(_boundingBox), _scaleFactor),
    );
    let _options = _Record_1([["precision", _precision], [
      "scaleFactor",
      _scaleFactor,
    ]]);
    let _strokeWith = _solidus_2(0.5, _scaleFactor);
    let _yTranslation = _plusSign_2(
      _height_1(_scaledBoundingBox),
      _asterisk_2(2n, _at_2(_lowerLeft_1(_scaledBoundingBox), 2n)),
    );
    return _joinSvg_1([
      _format_2('<svg xmlns="%" width="%" height="%" viewBox="%">', [
        "http://www.w3.org/2000/svg",
        _decimalStringToScale_2(_width_1(_scaledBoundingBox), 1n),
        _decimalStringToScale_2(_height_1(_scaledBoundingBox), 1n),
        _asSvgViewBox_2(
          _scaledBoundingBox,
          _Record_1([["margin", 5n], ["precision", _precision]]),
        ),
      ]),
      _format_2(
        '<g fill="none" stroke="black" stroke-width="%%" transform="translate(0, %) scale(%, %)">',
        [
          _decimalStringToScale_2(_strokeWith, 4n),
          "%",
          _decimalStringToScale_2(_yTranslation, 4n),
          _decimalStringToScale_2(_scaleFactor, 4n),
          _decimalStringToScale_2(_negate_1(_scaleFactor), 4n),
        ],
      ),
      _self_1(_options),
      "</g>",
      "</svg>",
    ]);
  }, ["self/1", "height", "boundingCoordinates"]),
  '{ :self/1 :height :boundingCoordinates |\n\t\tlet actualBoundingBox = boundingCoordinates.Rectangle;\n\t\tlet boundingBox = actualBoundingBox.height.isZero.if {\n\t\t\tRectangle(\n\t\t\t\tactualBoundingBox.lowerLeft,\n\t\t\t\t[actualBoundingBox.right, actualBoundingBox.lower + 1]\n\t\t\t)\n\t\t} {\n\t\t\tactualBoundingBox\n\t\t};\n\t\tlet yRange = boundingBox.height;\n\t\tlet precision = (3 - yRange.log10.round).max(0);\n\t\tlet scaleFactor = (height / boundingBox.height);\n\t\tlet scaledBoundingBox = Rectangle(\n\t\t\tboundingBox.lowerLeft * scaleFactor,\n\t\t\tboundingBox.upperRight * scaleFactor\n\t\t); /* ? */\n\t\tlet options = (precision: precision, scaleFactor: scaleFactor);\n\t\tlet strokeWith = (0.5 / scaleFactor);\n\t\tlet yTranslation = scaledBoundingBox.height + (2 * scaledBoundingBox.lowerLeft[2]);\n\t\t[\n\t\t\t\'<svg xmlns="%" width="%" height="%" viewBox="%">\'.format(\n\t\t\t\t[\n\t\t\t\t\t\'http://www.w3.org/2000/svg\',\n\t\t\t\t\tscaledBoundingBox.width.decimalStringToScale(1),\n\t\t\t\t\tscaledBoundingBox.height.decimalStringToScale(1),\n\t\t\t\t\tscaledBoundingBox.asSvgViewBox(\n\t\t\t\t\t\t(\n\t\t\t\t\t\t\tmargin: 5,\n\t\t\t\t\t\t\tprecision: precision\n\t\t\t\t\t\t)\n\t\t\t\t\t)\n\t\t\t\t]\n\t\t\t),\n\t\t\t\'<g fill="none" stroke="black" stroke-width="%%" transform="translate(0, %) scale(%, %)">\'.format(\n\t\t\t\t[\n\t\t\t\t\tstrokeWith.decimalStringToScale(4), \'%\',\n\t\t\t\t\tyTranslation.decimalStringToScale(4),\n\t\t\t\t\tscaleFactor.decimalStringToScale(4),\n\t\t\t\t\tscaleFactor.negate.decimalStringToScale(4)\n\t\t\t\t]\n\t\t\t),\n\t\t\tself(options),\n\t\t\t\'</g>\',\n\t\t\t\'</svg>\'\n\t\t].joinSvg\n\t}',
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Svg",
  "svgArcTo",
  [
    "rx",
    "ry",
    "xAxisRotation",
    "largeArcFlag",
    "sweepFlag",
    "x",
    "y",
    "precision",
  ],
  sl.annotateFunction(
    function (
      _rx,
      _ry,
      _xAxisRotation,
      _largeArcFlag,
      _sweepFlag,
      _x,
      _y,
      _precision,
    ) {
      /* Statements */
      return _format_2("A % % % % % %,%", [
        _decimalStringToScale_2(_rx, _precision),
        _decimalStringToScale_2(_ry, _precision),
        _decimalStringToScale_2(_xAxisRotation, _precision),
        _integerString_1(_boole_1(_largeArcFlag)),
        _integerString_1(_boole_1(_sweepFlag)),
        _decimalStringToScale_2(_x, _precision),
        _decimalStringToScale_2(_y, _precision),
      ]);
    },
    [
      "rx",
      "ry",
      "xAxisRotation",
      "largeArcFlag",
      "sweepFlag",
      "x",
      "y",
      "precision",
    ],
  ),
  "{ :rx :ry :xAxisRotation :largeArcFlag :sweepFlag :x :y :precision |\n\t\t'A % % % % % %,%'.format(\n\t\t\t[\n\t\t\t\trx.decimalStringToScale(precision),\n\t\t\t\try.decimalStringToScale(precision),\n\t\t\t\txAxisRotation.decimalStringToScale(precision),\n\t\t\t\tlargeArcFlag.boole.integerString,\n\t\t\t\tsweepFlag.boole.integerString,\n\t\t\t\tx.decimalStringToScale(precision),\n\t\t\t\ty.decimalStringToScale(precision)\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Svg",
  "svgArcTo",
  [
    "rx",
    "ry",
    "xAxisRotation",
    "largeArcFlag",
    "sweepFlag",
    "x",
    "y",
    "precision",
  ],
  sl.annotateFunction(
    function (
      _rx,
      _ry,
      _xAxisRotation,
      _largeArcFlag,
      _sweepFlag,
      _x,
      _y,
      _precision,
    ) {
      /* Statements */
      return _format_2("A % % % % % %,%", [
        _decimalStringToScale_2(_rx, _precision),
        _decimalStringToScale_2(_ry, _precision),
        _decimalStringToScale_2(_xAxisRotation, _precision),
        _integerString_1(_boole_1(_largeArcFlag)),
        _integerString_1(_boole_1(_sweepFlag)),
        _decimalStringToScale_2(_x, _precision),
        _decimalStringToScale_2(_y, _precision),
      ]);
    },
    [
      "rx",
      "ry",
      "xAxisRotation",
      "largeArcFlag",
      "sweepFlag",
      "x",
      "y",
      "precision",
    ],
  ),
  "{ :rx :ry :xAxisRotation :largeArcFlag :sweepFlag :x :y :precision |\n\t\t'A % % % % % %,%'.format(\n\t\t\t[\n\t\t\t\trx.decimalStringToScale(precision),\n\t\t\t\try.decimalStringToScale(precision),\n\t\t\t\txAxisRotation.decimalStringToScale(precision),\n\t\t\t\tlargeArcFlag.boole.integerString,\n\t\t\t\tsweepFlag.boole.integerString,\n\t\t\t\tx.decimalStringToScale(precision),\n\t\t\t\ty.decimalStringToScale(precision)\n\t\t\t]\n\t\t)\n\t}",
);
