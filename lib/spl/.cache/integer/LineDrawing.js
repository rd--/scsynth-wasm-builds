_declareType_6("LineDrawing", false, "LineDrawing", ["@Object"], [
  "geometryList",
  "metadata",
], "List");
_declareMethodList_3(["LineDrawing"], "LineDrawing", [[
  ["LineDrawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["boundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5nZW9tZXRyeUxpc3QuY29sbGVjdChib3VuZGluZ0JveC8xKS5ib3VuZGluZ0JveE1lcmdpbmcKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _boundingBoxMerging_1(
      _collect_2(_geometryList_1(_self), _boundingBox_1),
    );
  }, ["self"]),
], [
  ["drawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdmdTdHJpbmcKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _svgString_1(_self);
  }, ["self"]),
], [
  ["height"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tZXRhZGF0YS5hdElmQWJzZW50KCdoZWlnaHQnKSB7CgkJCTEwMAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atIfAbsent_3(
      _metadata_1(_self),
      "height",
      sl.annotateFunction(function () {
        /* Statements */
        return 100n;
      }, []),
    );
  }, ["self"]),
], [
  ["heightInPlace"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5tZXRhZGF0YS5wdXQhKCdoZWlnaHQnLCBhTnVtYmVyKQoJfQ==",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _putInPlace_3(_metadata_1(_self), "height", _aNumber);
  }, ["self", "aNumber"]),
], [
  ["imgElementString"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHN2Z1RleHQgPSBzZWxmLnN2Z1N0cmluZzsKCQlsZXQgc3ZnRW5jb2RlZCA9IHN2Z1RleHQuYXNjaWlCeXRlQXJyYXkuYmFzZTY0RW5jb2RlOwoJCWxldCBzdmdFbmNvZGVkUHJldHR5ID0gc3ZnRW5jb2RlZC5jaHVua3NPZig3NikudW5saW5lczsKCQknPGltZyBzcmM9ImRhdGE6aW1hZ2Uvc3ZnK3htbDtiYXNlNjQsXG4lIj4nLmZvcm1hdChbc3ZnRW5jb2RlZFByZXR0eV0pCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _svgText = _svgString_1(_self);
    let _svgEncoded = _base64Encode_1(_asciiByteArray_1(_svgText));
    let _svgEncodedPretty = _unlines_1(_chunksOf_2(_svgEncoded, 76n));
    return _format_2('<img src="data:image/svg+xml;base64,\n%">', [
      _svgEncodedPretty,
    ]);
  }, ["self"]),
], [
  ["objectUrl"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS5zdmdTdHJpbmcKCQkudXRmOEJ5dGVBcnJheQoJCS5CaW5hcnlMYXJnZU9iamVjdCgKCQkJKHR5cGU6ICdpbWFnZS9zdmcreG1sJykKCQkpLmNyZWF0ZU9iamVjdFVybAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _createObjectUrl_1(
      _BinaryLargeObject_2(
        _utf8ByteArray_1(_svgString_1(_self)),
        _Record_1([["type", "image/svg+xml"]]),
      ),
    );
  }, ["self"]),
], [
  ["svgString"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGJvdW5kaW5nQ29vcmRpbmF0ZXMgPSBzZWxmLmJvdW5kaW5nQm94OwoJCXsgOm9wdGlvbnMgfAoJCQlzZWxmLmdlb21ldHJ5TGlzdC5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJZWFjaC5zdmdGcmFnbWVudChvcHRpb25zKQoJCQl9CgkJfS5zY2FsZWRTdmdGcmFnbWVudHMoCgkJCXNlbGYuaGVpZ2h0LAoJCQlib3VuZGluZ0Nvb3JkaW5hdGVzCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _boundingCoordinates = _boundingBox_1(_self);
    return _scaledSvgFragments_3(
      sl.annotateFunction(function (_options) {
        /* Statements */
        return _collect_2(
          _geometryList_1(_self),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _svgFragment_2(_each, _options);
          }, ["each"]),
        );
      }, ["options"]),
      _height_1(_self),
      _boundingCoordinates,
    );
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "LineDrawing", [[
  ["LineDrawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc01hdHJpeC5pZiB7CgkJCWxldCBbbSwgbl0gPSBzZWxmLnNoYXBlOwoJCQkobiA9IDIpLmlmIHsKCQkJCXNlbGYuTGluZS5MaW5lRHJhd2luZwoJCQl9IHsKCQkJCXNlbGYuZXJyb3IoJ0xpbmVEcmF3aW5nJykKCQkJfQoJCX0gewoJCQlMaW5lRHJhd2luZyhzZWxmKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isMatrix_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_shape_1(_self), 2n);
        let _m = _at_2(__SplVar1, 1n);
        let _n = _at_2(__SplVar1, 2n);
        return _if_3(
          _equalsSign_2(_n, 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return _LineDrawing_1(_Line_1(_self));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "LineDrawing");
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _LineDrawing_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["LineDrawing"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJdW5jaGVja2VkTGluZURyYXdpbmcoCgkJCXNlbGYuZmxhdHRlbiwKCQkJb3B0aW9ucwoJCSkKCX0=",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    return _uncheckedLineDrawing_2(_flatten_1(_self), _options);
  }, ["self", "options"]),
], [
  ["LineDrawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJTGluZURyYXdpbmcoCgkJCXNlbGYsCgkJCSgKCQkJCWhlaWdodDogMTAwCgkJCSkKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _LineDrawing_2(_self, _Record_1([["height", 100n]]));
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "LineDrawing", [[
  ["circularPartitionsDrawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHJhZGl1cyA9IDE7CgkJbGV0IGNpcmNsZUNvdW50ID0gc2VsZi5zaXplICsgMTsKCQlsZXQgcGVyaW9kID0gc2VsZi5hbnlPbmUuc3VtOwoJCWxldCBpbm5lckNpcmNsZSA9IFtwZXJpb2RdOwoJCWxldCBwbGFjZXMgPSBbCgkJCVtpbm5lckNpcmNsZV0sCgkJCXNlbGYKCQldLmNhdGVuYXRlLmNvbGxlY3QocHJlZml4U3VtLzEpOwoJCWxldCBhbmdsZXMgPSBwbGFjZXMuY29sbGVjdCB7IDpwIHwKCQkJcC5jb2xsZWN0IHsgOnEgfAoJCQkJKChxIC8gcGVyaW9kKS5uZWdhdGUgKiAyLnBpICsgMC41LnBpKSAlIDIucGkKCQkJfQoJCX07CgkJbGV0IGNpcmNsZXMgPSAxLnRvQ29sbGVjdChjaXJjbGVDb3VudCkgeyA6ZWFjaCB8CgkJCUNpcmNsZShbMCAwXSwgZWFjaCAqIHJhZGl1cykKCQl9OwoJCWxldCBsaW5lcyA9IDEudG9Db2xsZWN0KGNpcmNsZUNvdW50KSB7IDplYWNoIHwKCQkJbGV0IGlubmVyUmFkaXVzID0gZWFjaCAtIDEgKiByYWRpdXM7CgkJCWxldCBvdXRlclJhZGl1cyA9IGVhY2ggKiByYWRpdXM7CgkJCWFuZ2xlc1tlYWNoXS5jb2xsZWN0IHsgOnRoZXRhIHwKCQkJCVtpbm5lclJhZGl1cyB0aGV0YTsgb3V0ZXJSYWRpdXMgdGhldGFdCgkJCQkuZnJvbVBvbGFyQ29vcmRpbmF0ZXMKCQkJCS5MaW5lCgkJCX0KCQl9OwoJCVtjaXJjbGVzLCBsaW5lc10uTGluZURyYXdpbmcKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _radius = 1n;
    let _circleCount = _plusSign_2(_size_1(_self), 1n);
    let _period = _sum_1(_anyOne_1(_self));
    let _innerCircle = [_period];
    let _places = _collect_2(
      _catenate_1([[_innerCircle], _self]),
      _prefixSum_1,
    );
    let _angles = _collect_2(
      _places,
      sl.annotateFunction(function (_p) {
        /* Statements */
        return _collect_2(
          _p,
          sl.annotateFunction(function (_q) {
            /* Statements */
            return _percentSign_2(
              _plusSign_2(
                _asterisk_2(_negate_1(_solidus_2(_q, _period)), _pi_1(2n)),
                _pi_1(0.5),
              ),
              _pi_1(2n),
            );
          }, ["q"]),
        );
      }, ["p"]),
    );
    let _circles = _toCollect_3(
      1n,
      _circleCount,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _Circle_2([0n, 0n], _asterisk_2(_each, _radius));
      }, ["each"]),
    );
    let _lines = _toCollect_3(
      1n,
      _circleCount,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _innerRadius = _asterisk_2(_hyphenMinus_2(_each, 1n), _radius);
        let _outerRadius = _asterisk_2(_each, _radius);
        return _collect_2(
          _at_2(_angles, _each),
          sl.annotateFunction(function (_theta) {
            /* Statements */
            return _Line_1(
              _fromPolarCoordinates_1([[_innerRadius, _theta], [
                _outerRadius,
                _theta,
              ]]),
            );
          }, ["theta"]),
        );
      }, ["each"]),
    );
    return _LineDrawing_1([_circles, _lines]);
  }, ["self"]),
], [
  ["rectangularPartitionsDrawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHJvd0hlaWdodCA9IDEwOwoJCWxldCByb3dDb3VudCA9IHNlbGYuc2l6ZTsKCQlsZXQgY29sdW1uV2lkdGggPSByb3dIZWlnaHQgKiByb3dDb3VudCAqIDIuZ29sZGVuUmF0aW87CgkJbGV0IGhlaWdodCA9IHJvd0NvdW50ICogcm93SGVpZ2h0OwoJCWxldCBwZXJpb2QgPSBzZWxmLmFueU9uZS5zdW07CgkJbGV0IHBsYWNlcyA9IHNlbGYuY29sbGVjdChwcmVmaXhTdW0vMSk7CgkJbGV0IG1hcmtzID0gcGxhY2VzLmNvbGxlY3QgeyA6cCB8CgkJCXAuY29sbGVjdCB7IDpxIHwKCQkJCXEgKiAoY29sdW1uV2lkdGggLyBwZXJpb2QpCgkJCX0KCQl9OwoJCWxldCBob3Jpem9udGFsTGluZXMgPSAwLnRvQ29sbGVjdChyb3dDb3VudCkgeyA6ZWFjaCB8CgkJCWxldCB5ID0gZWFjaCAqIHJvd0hlaWdodDsKCQkJTGluZShbMCB5OyBjb2x1bW5XaWR0aCB5XSkKCQl9OwoJCWxldCBsZWZ0bW9zdFZlcnRpY2FsTGluZSA9IExpbmUoWzAgMDsgMCBoZWlnaHRdKTsKCQlsZXQgdmVydGljYWxMaW5lcyA9IDEudG9Db2xsZWN0KHJvd0NvdW50KSB7IDplYWNoIHwKCQkJbGV0IHkxID0gaGVpZ2h0IC0gKGVhY2ggKiByb3dIZWlnaHQpOwoJCQlsZXQgeTIgPSBoZWlnaHQgLSAoZWFjaCAtIDEgKiByb3dIZWlnaHQpOwoJCQltYXJrc1tlYWNoXS5jb2xsZWN0IHsgOnggfAoJCQkJTGluZShbeCB5MTsgeCB5Ml0pCgkJCX0KCQl9OwoJCVsKCQkJaG9yaXpvbnRhbExpbmVzLAoJCQlsZWZ0bW9zdFZlcnRpY2FsTGluZSwKCQkJdmVydGljYWxMaW5lcwoJCV0uTGluZURyYXdpbmcKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _rowHeight = 10n;
    let _rowCount = _size_1(_self);
    let _columnWidth = _asterisk_2(
      _asterisk_2(_rowHeight, _rowCount),
      _goldenRatio_1(2n),
    );
    let _height = _asterisk_2(_rowCount, _rowHeight);
    let _period = _sum_1(_anyOne_1(_self));
    let _places = _collect_2(_self, _prefixSum_1);
    let _marks = _collect_2(
      _places,
      sl.annotateFunction(function (_p) {
        /* Statements */
        return _collect_2(
          _p,
          sl.annotateFunction(function (_q) {
            /* Statements */
            return _asterisk_2(_q, _solidus_2(_columnWidth, _period));
          }, ["q"]),
        );
      }, ["p"]),
    );
    let _horizontalLines = _toCollect_3(
      0n,
      _rowCount,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _y = _asterisk_2(_each, _rowHeight);
        return _Line_1([[0n, _y], [_columnWidth, _y]]);
      }, ["each"]),
    );
    let _leftmostVerticalLine = _Line_1([[0n, 0n], [0n, _height]]);
    let _verticalLines = _toCollect_3(
      1n,
      _rowCount,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _y1 = _hyphenMinus_2(_height, _asterisk_2(_each, _rowHeight));
        let _y2 = _hyphenMinus_2(
          _height,
          _asterisk_2(_hyphenMinus_2(_each, 1n), _rowHeight),
        );
        return _collect_2(
          _at_2(_marks, _each),
          sl.annotateFunction(function (_x) {
            /* Statements */
            return _Line_1([[_x, _y1], [_x, _y2]]);
          }, ["x"]),
        );
      }, ["each"]),
    );
    return _LineDrawing_1([
      _horizontalLines,
      _leftmostVerticalLine,
      _verticalLines,
    ]);
  }, ["self"]),
]]);
