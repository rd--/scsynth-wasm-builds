/*  Requires: Decimal Interval  */

_declareType_6("Plot", false, "Plot", ["@Object"], [
  "pageList",
  "format",
  "options",
], null);
_declareMethodList_3(["Plot"], "Plot", [[
  ["LineDrawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mb3JtYXQuY2FzZU9mKAoJCQlbCgkJCQknYXJyYXknIC0+IHsKCQkJCQlzZWxmLmFycmF5Q29sb3VyR3JpZC5MaW5lRHJhd2luZwoJCQkJfSwKCQkJCSdtYXRyaXgnIC0+IHsKCQkJCQlzZWxmLm1hdHJpeENvbG91ckdyaWQuTGluZURyYXdpbmcKCQkJCX0KCQkJXQoJCSkgewoJCQlzZWxmLmNvbHVtbkNvdW50LmNhc2VPZigKCQkJCVsKCQkJCQkxTCAtPiB7CgkJCQkJCXNlbGYubGluZURyYXdpbmdZCgkJCQkJfSwKCQkJCQkyTCAtPiB7CgkJCQkJCXNlbGYubGluZURyYXdpbmdYeQoJCQkJCX0sCgkJCQkJM0wgLT4gewoJCQkJCQlzZWxmLmxpbmVEcmF3aW5nWHl6CgkJCQkJfQoJCQkJXQoJCQkpIHsKCQkJCXNlbGYudW5pbXBsZW1lbnRlZENhc2UoJ0xpbmVEcmF3aW5nJykKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _caseOf_3(
      _format_1(_self),
      [
        _hyphenMinusGreaterThanSign_2(
          "array",
          sl.annotateFunction(function () {
            /* Statements */
            return _LineDrawing_1(_arrayColourGrid_1(_self));
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "matrix",
          sl.annotateFunction(function () {
            /* Statements */
            return _LineDrawing_1(_matrixColourGrid_1(_self));
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _caseOf_3(
          _columnCount_1(_self),
          [
            _hyphenMinusGreaterThanSign_2(
              1n,
              sl.annotateFunction(function () {
                /* Statements */
                return _lineDrawingY_1(_self);
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              2n,
              sl.annotateFunction(function () {
                /* Statements */
                return _lineDrawingXy_1(_self);
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              3n,
              sl.annotateFunction(function () {
                /* Statements */
                return _lineDrawingXyz_1(_self);
              }, []),
            ),
          ],
          sl.annotateFunction(function () {
            /* Statements */
            return _unimplementedCase_2(_self, "LineDrawing");
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["arrayColourGrid"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtjb250ZW50c10gPSBzZWxmLnBhZ2VMaXN0OwoJCXNlbGYuYXNzZXJ0U2NhbGVJc0xpbmVhcjsKCQlDb2xvdXJHcmlkKGNvbnRlbnRzKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_pageList_1(_self), 1n);
    let _contents = _at_2(__SplVar1, 1n);
    _assertScaleIsLinear_1(_self);
    return _ColourGrid_1(_contents);
  }, ["self"]),
], [
  ["assertScaleIsLinear"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuc2NhbGUgPSAnbGluZWFyJykuaWZGYWxzZSB7CgkJCXNlbGYuZXJyb3IoJ3NjYWxlIG5vdCBsaW5lYXInKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ifFalse_2(
      _equalsSign_2(_scale_1(_self), "linear"),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "scale not linear");
      }, []),
    );
  }, ["self"]),
], [
  ["columnCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGNvdW50cyA9IHNlbGYucGFnZUxpc3QuY29sbGVjdCB7IDplYWNoIHwKCQkJbGV0IFtyb3dDb3VudCwgY29sdW1uQ291bnRdID0gZWFjaC5zaGFwZTsKCQkJY29sdW1uQ291bnQKCQl9Lm51YjsKCQkoY291bnRzLnNpemUgPSAxTCkuaWYgewoJCQljb3VudHMuYW55T25lCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ2NvbHVtbkNvdW50OiBwYWdlcyBoYXZlIGRpZmZlcmluZyBjb2x1bW4gY291bnRzJykKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _counts = _nub_1(
      _collect_2(
        _pageList_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          let __SplVar2 = _assertIsOfSize_2(_shape_1(_each), 2n);
          let _rowCount = _at_2(__SplVar2, 1n);
          let _columnCount = _at_2(__SplVar2, 2n);
          return _columnCount;
        }, ["each"]),
      ),
    );
    return _if_3(
      _equalsSign_2(_size_1(_counts), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _anyOne_1(_counts);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(
          _self,
          "columnCount: pages have differing column counts",
        );
      }, []),
    );
  }, ["self"]),
], [
  ["drawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJLyogVGhlIGFycmF5IGFuZCBtYXRyaXggY2FzZXMgYXJlIHRvIHJldGFpbiB0aGUgZGlzdGluY3QgZGlyZWN0IGZvcm0uICBUaGUgSGVscC9JbWFnZSBmaWxlcyBhcmUgY3VycmVudGx5IHN0b3JlZCBpbiB0aGUgZGlyZWN0IGZvcm0uICovCgkJc2VsZi5mb3JtYXQuY2FzZU9mKAoJCQlbCgkJCQknYXJyYXknIC0+IHsKCQkJCQlzZWxmLmFycmF5Q29sb3VyR3JpZC5kcmF3aW5nCgkJCQl9LAoJCQkJJ2dyYXBoJyAtPiB7CgkJCQkJbGV0IFtncmFwaF0gPSBzZWxmLnBhZ2VMaXN0OwoJCQkJCWdyYXBoLmRvdERyYXdpbmcoc2VsZi5vcHRpb25zKQoJCQkJfSwKCQkJCSdtYXRyaXgnIC0+IHsKCQkJCQlzZWxmLm1hdHJpeENvbG91ckdyaWQuZHJhd2luZwoJCQkJfQoJCQldCgkJKSB7CgkJCXNlbGYuTGluZURyYXdpbmcuZHJhd2luZwoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _caseOf_3(
      _format_1(_self),
      [
        _hyphenMinusGreaterThanSign_2(
          "array",
          sl.annotateFunction(function () {
            /* Statements */
            return _drawing_1(_arrayColourGrid_1(_self));
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "graph",
          sl.annotateFunction(function () {
            /* Statements */
            let __SplVar3 = _assertIsOfSize_2(_pageList_1(_self), 1n);
            let _graph = _at_2(__SplVar3, 1n);
            return _dotDrawing_2(_graph, _options_1(_self));
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "matrix",
          sl.annotateFunction(function () {
            /* Statements */
            return _drawing_1(_matrixColourGrid_1(_self));
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _drawing_1(_LineDrawing_1(_self));
      }, []),
    );
  }, ["self"]),
], [
  ["height"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vcHRpb25zLmF0SWZBYnNlbnQoJ2hlaWdodCcpIHsKCQkJMTAwLjAKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atIfAbsent_3(
      _options_1(_self),
      "height",
      sl.annotateFunction(function () {
        /* Statements */
        return 100.0;
      }, []),
    );
  }, ["self"]),
], [
  ["height"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5vcHRpb25zLnB1dCEoJ2hlaWdodCcsIGFOdW1iZXIpCgl9",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _putInPlace_3(_options_1(_self), "height", _aNumber);
  }, ["self", "aNumber"]),
], [
  ["lineDrawingXy"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHNlZ21lbnRzID0gc2VsZi5wYWdlTGlzdC5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLnNlZ21lbnRQbG90RGF0YSgKCQkJCXNlbGYuc2NhbGUuc2NhbGVGdW5jdGlvbgoJCQkpCgkJfS5jYXRlbmF0ZTsKCQlsZXQgciA9IHNlZ21lbnRzLmNhdGVuYXRlLmNvb3JkaW5hdGVCb3VuZGluZ0JveC5SZWN0YW5nbGU7CgkJbGV0IHcgPSByLndpZHRoOwoJCWxldCBoID0gci5oZWlnaHQ7CgkJbGV0IGRhdGFSYXRpbyA9IHcgLyBoOwoJCWxldCBhc3BlY3RSYXRpbyA9ICgoZGF0YVJhdGlvIC0gMS4wKS5hYnMgPCAwLjA3NSkuaWYgewoJCQlkYXRhUmF0aW8KCQl9IHsKCQkJMS4wLmdvbGRlblJhdGlvCgkJfTsKCQlsZXQgeFNjYWxhciA9IGFzcGVjdFJhdGlvIC8gZGF0YVJhdGlvOwoJCWxldCBzY2FsZWRTZWdtZW50cyA9IHNlZ21lbnRzLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCWVhY2ggKiBbW3hTY2FsYXIsIDEuMF1dCgkJfTsKCQlsZXQgaXRlbXMgPSBbXTsKCQlsZXQgZ2VuLzEgPSBzZWxmLmZvcm1hdC5jYXNlT2YoCgkJCSgKCQkJCSdkaXNjcmV0ZSc6IHsKCQkJCQl7IDpwIHwKCQkJCQkJcC5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJCQkJbGV0IFt4LCB5XSA9IGVhY2g7CgkJCQkJCQlMaW5lKFt4IDAuMDsgeCB5XSkKCQkJCQkJfQoJCQkJCX0KCQkJCX0sCgkJCQknbGluZSc6IHsKCQkJCQl7IDpwIHwKCQkJCQkJW3AuTGluZV0KCQkJCQl9CgkJCQl9LAoJCQkJJ3BvaW50TGluZSc6IHsKCQkJCQl7IDpwIHwKCQkJCQkJW3AuTGluZSwgcC5Qb2ludENsb3VkXQoJCQkJCX0KCQkJCX0sCgkJCQknc2NhdHRlcic6IHsKCQkJCQl7IDpwIHwKCQkJCQkJW3AuUG9pbnRDbG91ZF0KCQkJCQl9CgkJCQl9CgkJCSkKCQkpOwoJCS8qCgkJci5pbmNsdWRlc1koMC4wKS5pZlRydWUgewoJCQlpdGVtcy5hZGQhKFBvaW50KFtyLmxlZnQgKiB4U2NhbGFyLCAwLjBdKSkKCQl9OwoJCXIuaW5jbHVkZXNYKDAuMCkuaWZUcnVlIHsKCQkJaXRlbXMuYWRkIShQb2ludChbMC4wLCByLnVwcGVyXSkpCgkJfTsKCQkqLwoJCXNjYWxlZFNlZ21lbnRzLmRvIHsgOmVhY2ggfAoJCQlpdGVtcy5hZGRBbGwhKGVhY2guZ2VuKQoJCX07CgkJTGluZURyYXdpbmcoaXRlbXMsIChoZWlnaHQ6IHNlbGYuaGVpZ2h0KSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _segments = _catenate_1(
      _collect_2(
        _pageList_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _segmentPlotData_2(_each, _scaleFunction_1(_scale_1(_self)));
        }, ["each"]),
      ),
    );
    let _r = _Rectangle_1(_coordinateBoundingBox_1(_catenate_1(_segments)));
    let _w = _width_1(_r);
    let _h = _height_1(_r);
    let _dataRatio = _solidus_2(_w, _h);
    let _aspectRatio = _if_3(
      _lessThanSign_2(_abs_1(_hyphenMinus_2(_dataRatio, 1.0)), 0.075),
      sl.annotateFunction(function () {
        /* Statements */
        return _dataRatio;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _goldenRatio_1(1.0);
      }, []),
    );
    let _xScalar = _solidus_2(_aspectRatio, _dataRatio);
    let _scaledSegments = _collect_2(
      _segments,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _asterisk_2(_each, [[_xScalar, 1.0]]);
      }, ["each"]),
    );
    let _items = [];
    let _gen_1 = _caseOf_2(
      _format_1(_self),
      _Record_1([[
        "discrete",
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_p) {
            /* Statements */
            return _collect_2(
              _p,
              sl.annotateFunction(function (_each) {
                /* Statements */
                let __SplVar4 = _assertIsOfSize_2(_each, 2n);
                let _x = _at_2(__SplVar4, 1n);
                let _y = _at_2(__SplVar4, 2n);
                return _Line_1([[_x, 0.0], [_x, _y]]);
              }, ["each"]),
            );
          }, ["p"]);
        }, []),
      ], [
        "line",
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_p) {
            /* Statements */
            return [_Line_1(_p)];
          }, ["p"]);
        }, []),
      ], [
        "pointLine",
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_p) {
            /* Statements */
            return [_Line_1(_p), _PointCloud_1(_p)];
          }, ["p"]);
        }, []),
      ], [
        "scatter",
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_p) {
            /* Statements */
            return [_PointCloud_1(_p)];
          }, ["p"]);
        }, []),
      ]]),
    );
    sl.splArityCheck(_gen_1, 1, "Initializer: _gen_1");
    _do_2(
      _scaledSegments,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addAllInPlace_2(_items, _gen_1(_each));
      }, ["each"]),
    );
    return _LineDrawing_2(_items, _Record_1([["height", _height_1(_self)]]));
  }, ["self"]),
], [
  ["lineDrawingXyz"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuZm9ybWF0ID0gJ2xpbmUnKS5pZiB7CgkJCWxldCBwLzEgPSBBeG9ub21ldHJpY1Byb2plY3Rpb24oCgkJCQkxLzYucGksIDAuMCwgMC4wLAoJCQkJMC41LCAxLjAsIDEuMAoJCQkpLnVuYXJ5RnVuY3Rpb247CgkJCWxldCB0ID0geyA6bGlzdCB8CgkJCQlsaXN0LmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQkJbGV0IFt4LCB5LCB6XSA9IGVhY2g7CgkJCQkJcChbeC5uZWdhdGUsIHosIHkubmVnYXRlXSkKCQkJCX0KCQkJfTsKCQkJbGV0IGwgPSBzZWxmLnBhZ2VMaXN0LmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQllYWNoLnQuTGluZQoJCQl9OwoJCQlMaW5lRHJhd2luZyhsLCAoaGVpZ2h0OiBzZWxmLmhlaWdodCkpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ27DlzMgbWF0cml4OiBmb3JtYXQgbXVzdCBiZSBsaW5lJykKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_format_1(_self), "line"),
      sl.annotateFunction(function () {
        /* Statements */
        let _p_1 = _unaryFunction_1(
          _AxonometricProjection_6(
            _pi_1(_Fraction_2(1n, 6n)),
            0.0,
            0.0,
            0.5,
            1.0,
            1.0,
          ),
        );
        sl.splArityCheck(_p_1, 1, "Initializer: _p_1");
        let _t_1 = sl.annotateFunction(function (_list) {
          /* Statements */
          return _collect_2(
            _list,
            sl.annotateFunction(function (_each) {
              /* Statements */
              let __SplVar5 = _assertIsOfSize_2(_each, 3n);
              let _x = _at_2(__SplVar5, 1n);
              let _y = _at_2(__SplVar5, 2n);
              let _z = _at_2(__SplVar5, 3n);
              return _p_1([_negate_1(_x), _z, _negate_1(_y)]);
            }, ["each"]),
          );
        }, ["list"]);
        sl.splArityCheck(_t_1, 1, "Initializer: _t_1");
        let _l = _collect_2(
          _pageList_1(_self),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _Line_1(_t_1(_each));
          }, ["each"]),
        );
        return _LineDrawing_2(_l, _Record_1([["height", _height_1(_self)]]));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "n×3 matrix: format must be line");
      }, []),
    );
  }, ["self"]),
], [
  ["lineDrawingY"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGxvdCgKCQkJc2VsZi5wYWdlTGlzdC5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJZWFjaC53aXRoSW5kZXhDb2xsZWN0IHsgOml0ZW0gOnggfAoJCQkJCWxldCBbeV0gPSBpdGVtOwoJCQkJCVt4LCB5XQoJCQkJfQoJCQl9LAoJCQlzZWxmLmZvcm1hdAoJCSkuTGluZURyYXdpbmcKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _LineDrawing_1(
      _Plot_2(
        _collect_2(
          _pageList_1(_self),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _withIndexCollect_2(
              _each,
              sl.annotateFunction(function (_item, _x) {
                /* Statements */
                let __SplVar6 = _assertIsOfSize_2(_item, 1n);
                let _y = _at_2(__SplVar6, 1n);
                return [_x, _y];
              }, ["item", "x"]),
            );
          }, ["each"]),
        ),
        _format_1(_self),
      ),
    );
  }, ["self"]),
], [
  ["log"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vcHRpb25zWydzY2FsZSddIDo9ICdsb2cnOwoJCXNlbGYKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _putInPlace_3(_options_1(_self), "scale", "log");
    return _self;
  }, ["self"]),
], [
  ["logScale"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vcHRpb25zWydzY2FsZSddIDo9ICdsb2dTY2FsZSc7CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _putInPlace_3(_options_1(_self), "scale", "logScale");
    return _self;
  }, ["self"]),
], [
  ["matrixColourGrid"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtjb250ZW50c10gPSBzZWxmLnBhZ2VMaXN0OwoJCUNvbG91ckdyaWQoCgkJCWNvbnRlbnRzLmRlZXBDb2xsZWN0KAoJCQkJc2VsZi5zY2FsZS5zY2FsZUZ1bmN0aW9uCgkJCSkuZ3JleXNjYWxlTWF0cml4CgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar7 = _assertIsOfSize_2(_pageList_1(_self), 1n);
    let _contents = _at_2(__SplVar7, 1n);
    return _ColourGrid_1(
      _greyscaleMatrix_1(
        _deepCollect_2(_contents, _scaleFunction_1(_scale_1(_self))),
      ),
    );
  }, ["self"]),
], [
  ["pageCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYWdlTGlzdC5zaXplCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_pageList_1(_self));
  }, ["self"]),
], [
  ["scale"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vcHRpb25zLmF0SWZBYnNlbnQoJ3NjYWxlJykgewoJCQknbGluZWFyJwoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atIfAbsent_3(
      _options_1(_self),
      "scale",
      sl.annotateFunction(function () {
        /* Statements */
        return "linear";
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "Plot", [[
  ["scaleFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYXNlT2YoCgkJCVsKCQkJCSdsaW5lYXInIC0+IHsgaWRlbnRpdHkvMSB9LAoJCQkJJ2xvZycgLT4geyBsb2cvMSB9LAoJCQkJJ2xvZ1NjYWxlJyAtPiB7IGxvZ1NjYWxlLzEgfQoJCQldCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _caseOf_2(_self, [
      _hyphenMinusGreaterThanSign_2(
        "linear",
        sl.annotateFunction(function () {
          /* Statements */
          return _identity_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "log",
        sl.annotateFunction(function () {
          /* Statements */
          return _log_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "logScale",
        sl.annotateFunction(function () {
          /* Statements */
          return _logScale_1;
        }, []),
      ),
    ]);
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Plot", [[
  ["arrayPlot"],
  ["self", "colourFunction/1"],
  "eyA6c2VsZiA6Y29sb3VyRnVuY3Rpb24vMSB8CgkJc2VsZgoJCS5kZWVwQ29sbGVjdChjb2xvdXJGdW5jdGlvbi8xKQoJCS5hcnJheVBsb3QKCX0=",
  sl.annotateFunction(function (_self, _colourFunction_1) {
    sl.splArityCheck(
      _colourFunction_1,
      1,
      "Function definition: _self, _colourFunction_1",
    ); /* Statements */
    return _arrayPlot_1(_deepCollect_2(_self, _colourFunction_1));
  }, ["self", "colourFunction/1"]),
], [
  ["arrayPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGZdLlBsb3QoJ2FycmF5JykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Plot_2([_self], "array");
  }, ["self"]),
], [
  ["autocorrelationPlot"],
  ["y", "k"],
  "eyA6eSA6ayB8CgkJeS5jb3JyZWxhdGlvbkZ1bmN0aW9uKFswTCAuLiBrXSkuZGlzY3JldGVQbG90Cgl9",
  sl.annotateFunction(function (_y, _k) {
    /* Statements */
    return _discretePlot_1(_correlationFunction_2(_y, _listRange_2(0n, _k)));
  }, ["y", "k"]),
], [
  ["autocorrelationPlot"],
  ["y"],
  "eyA6eSB8CgkJbGV0IGsgPSAoeS5zaXplLmxvZygxMEwpICogMTAuMCkuZmxvb3IubWF4KDFMKTsKCQl5LmF1dG9jb3JyZWxhdGlvblBsb3QoaykKCX0=",
  sl.annotateFunction(function (_y) {
    /* Statements */
    let _k = _max_2(_floor_1(_asterisk_2(_log_2(_size_1(_y), 10n), 10.0)), 1n);
    return _autocorrelationPlot_2(_y, _k);
  }, ["y"]),
], [
  ["circularMatrixPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFttLCBuXSA9IHNlbGYuc2hhcGU7CgkJbGV0IHRoZXRhID0gMi4wLnBpIC8gbTsKCQlsZXQgYyA9IHNlbGYuZ3JleXNjYWxlTWF0cml4OwoJCXsgOmkgOmogfAoJCQlBbm5vdGF0ZWRHZW9tZXRyeSgKCQkJCUFubnVsdXNTZWN0b3IoCgkJCQkJWzAuMCwgMC4wXSwKCQkJCQlbaiwgaiArIDEuMF0sCgkJCQkJW3RoZXRhICogKGkgLSAxLjApLCB0aGV0YSAqIGldCgkJCQkpLAoJCQkJKGZpbGxDb2xvdXI6IGNbaV1bal0pCgkJCSkKCQl9LnRhYmxlKDFMLnRvKG0pLCAxTC50byhuKSkuTGluZURyYXdpbmcKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar8 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _m = _at_2(__SplVar8, 1n);
    let _n = _at_2(__SplVar8, 2n);
    let _theta = _solidus_2(_pi_1(2.0), _m);
    let _c = _greyscaleMatrix_1(_self);
    return _LineDrawing_1(_table_3(
      sl.annotateFunction(function (_i, _j) {
        /* Statements */
        return _AnnotatedGeometry_2(
          _AnnulusSector_3([0.0, 0.0], [_j, _plusSign_2(_j, 1.0)], [
            _asterisk_2(_theta, _hyphenMinus_2(_i, 1.0)),
            _asterisk_2(_theta, _i),
          ]),
          _Record_1([["fillColour", _at_2(_at_2(_c, _i), _j)]]),
        );
      }, ["i", "j"]),
      _to_2(1n, _m),
      _to_2(1n, _n),
    ));
  }, ["self"]),
], [
  ["complexListPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mbGF0dGVuLnJlYWxJbWFnaW5hcnkuc2NhdHRlclBsb3QKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _scatterPlot_1(_realImaginary_1(_flatten_1(_self)));
  }, ["self"]),
], [
  ["complexPlot"],
  ["self", "k", "aFunction/1"],
  "eyA6c2VsZiA6ayA6YUZ1bmN0aW9uLzEgfAoJCWNvbXBsZXhQbG90Qnkoc2VsZiwgaywgYXJnLzEsIGFGdW5jdGlvbi8xKQoJfQ==",
  sl.annotateFunction(function (_self, _k, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _k, _aFunction_1",
    ); /* Statements */
    return _complexPlotBy_4(_self, _k, _arg_1, _aFunction_1);
  }, ["self", "k", "aFunction/1"]),
], [
  ["complexPlot"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBrID0gMTAwTDsKCQljb21wbGV4UGxvdChzZWxmLCBrLCBhRnVuY3Rpb24vMSkKCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _k = 100n;
    return _complexPlot_3(_self, _k, _aFunction_1);
  }, ["self", "aFunction/1"]),
], [
  ["complexPlotBy"],
  ["self", "k", "aspect/1", "aFunction/1"],
  "eyA6c2VsZiA6ayA6YXNwZWN0LzEgOmFGdW5jdGlvbi8xIHwKCQlsZXQgW21pbiwgbWF4XSA9IHNlbGY7CgkJbGV0IGNvbG91ckZ1bmN0aW9uLzEgPSAoCgkJCXN5c3RlbQoJCQkuY29sb3VyR3JhZGllbnRzWydLb3Zlc2knXVsnQ3ljbGljLU15Z2JtLTMwLTk1LUM3OFMyNSddCgkJCS5Db2xvdXJHcmFkaWVudAoJCQkudW5hcnlGdW5jdGlvbgoJCSk7CgkJbGV0IHIgPSAobWluLnJlYWwgLS0gbWF4LnJlYWwpLnN1YmRpdmlkZShrKTsKCQlsZXQgaSA9IChtaW4uaW1hZ2luYXJ5IC0tIG1heC5pbWFnaW5hcnkpLnN1YmRpdmlkZShrKTsKCQl7IDp4IDp5IHwKCQkJbGV0IHogPSBDb21wbGV4KHksIHgpOwoJCQljb2xvdXJGdW5jdGlvbihhRnVuY3Rpb24oeikuYXNwZWN0IC8gMi4wLnBpICsgMC41KQoJCX0udGFibGUoaSwgcikucmV2ZXJzZS5JbWFnZQoJfQ==",
  sl.annotateFunction(function (_self, _k, _aspect_1, _aFunction_1) {
    sl.splArityCheck(
      _aspect_1,
      1,
      "Function definition: _self, _k, _aspect_1, _aFunction_1",
    );
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _k, _aspect_1, _aFunction_1",
    ); /* Statements */
    let __SplVar9 = _assertIsOfSize_2(_self, 2n);
    let _min = _at_2(__SplVar9, 1n);
    let _max = _at_2(__SplVar9, 2n);
    let _colourFunction_1 = _unaryFunction_1(
      _ColourGradient_1(
        _at_2(
          _at_2(_colourGradients_1(_system), "Kovesi"),
          "Cyclic-Mygbm-30-95-C78S25",
        ),
      ),
    );
    sl.splArityCheck(_colourFunction_1, 1, "Initializer: _colourFunction_1");
    let _r = _subdivide_2(
      _hyphenMinusHyphenMinus_2(_real_1(_min), _real_1(_max)),
      _k,
    );
    let _i = _subdivide_2(
      _hyphenMinusHyphenMinus_2(_imaginary_1(_min), _imaginary_1(_max)),
      _k,
    );
    return _Image_1(_reverse_1(_table_3(
      sl.annotateFunction(function (_x, _y) {
        /* Statements */
        let _z = _Complex_2(_y, _x);
        return _colourFunction_1(
          _plusSign_2(_solidus_2(_aspect_1(_aFunction_1(_z)), _pi_1(2.0)), 0.5),
        );
      }, ["x", "y"]),
      _i,
      _r,
    )));
  }, ["self", "k", "aspect/1", "aFunction/1"]),
], [
  ["densityHistogramPlot"],
  ["d", "b1", "b2"],
  "eyA6ZCA6YjEgOmIyIHwKCQlkLmJpbkNvdW50cyhiMSwgYjIpLnRyYW5zcG9zZS5yZXZlcnNlLm1hdHJpeFBsb3QKCX0=",
  sl.annotateFunction(function (_d, _b1, _b2) {
    /* Statements */
    return _matrixPlot_1(_reverse_1(_transpose_1(_binCounts_3(_d, _b1, _b2))));
  }, ["d", "b1", "b2"]),
], [
  ["densityHistogramPlot"],
  ["d"],
  "eyA6ZCB8CgkJbGV0IFtwLCBxXSA9IGQubWluTWF4OwoJCWxldCBbeDEsIHkxXSA9IHA7CgkJbGV0IFt4MiwgeTJdID0gcTsKCQlsZXQgayA9IDExLjA7CgkJbGV0IHgzID0gKHgyIC0geDEpIC8gazsKCQlsZXQgeTMgPSAoeTIgLSB5MSkgLyBrOwoJCWxldCBiMSA9IFt4MSwgeDIgKyB4MywgeDNdOwoJCWxldCBiMiA9IFt5MSwgeTIgKyB5MywgeTNdOwoJCWRlbnNpdHlIaXN0b2dyYW1QbG90KGQsIGIxLCBiMikKCX0=",
  sl.annotateFunction(function (_d) {
    /* Statements */
    let __SplVar10 = _assertIsOfSize_2(_minMax_1(_d), 2n);
    let _p = _at_2(__SplVar10, 1n);
    let _q = _at_2(__SplVar10, 2n);
    let __SplVar11 = _assertIsOfSize_2(_p, 2n);
    let _x1 = _at_2(__SplVar11, 1n);
    let _y1 = _at_2(__SplVar11, 2n);
    let __SplVar12 = _assertIsOfSize_2(_q, 2n);
    let _x2 = _at_2(__SplVar12, 1n);
    let _y2 = _at_2(__SplVar12, 2n);
    let _k = 11.0;
    let _x3 = _solidus_2(_hyphenMinus_2(_x2, _x1), _k);
    let _y3 = _solidus_2(_hyphenMinus_2(_y2, _y1), _k);
    let _b1 = [_x1, _plusSign_2(_x2, _x3), _x3];
    let _b2 = [_y1, _plusSign_2(_y2, _y3), _y3];
    return _densityHistogramPlot_3(_d, _b1, _b2);
  }, ["d"]),
], [
  ["discretePlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlZFBsb3QoJ2Rpc2NyZXRlJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typedPlot_2(_self, "discrete");
  }, ["self"]),
], [
  ["fftPlot"],
  ["x", "n", "m", "s"],
  "eyA6eCA6biA6bSA6cyB8CgkJbGV0IGEgPSB4LmZmdChuKSAvICh4LnNpemUgLyAyLjApOwoJCWxldCBiID0gKGEgLyBhLmFicy5tYXgpLmFiczsKCQlsZXQgYyA9IG0uY2FzZU9mKAoJCQkoCgkJCQknSGFsZic6IHsgYi5maXJzdChuIC8vIDIpIH0sCgkJCQknQ2VudGVyZWQnOiB7IGIuZmZ0U2hpZnQgfQoJCQkpCgkJKTsKCQlsZXQgZCA9IGMubWF4KDEuMEUtNikuYWJzOwoJCWxldCBlID0gcy5jYXNlT2YoCgkJCSgKCQkJCSdMaW5lYXInOiB7IGQgfSwKCQkJCSdMb2dhcml0aG1pYyc6IHsgMjAuMCAqIGQubG9nKDEwKSB9CgkJCSkKCQkpOwoJCWUubGluZVBsb3QKCX0=",
  sl.annotateFunction(function (_x, _n, _m, _s) {
    /* Statements */
    let _a = _solidus_2(_fft_2(_x, _n), _solidus_2(_size_1(_x), 2.0));
    let _b = _abs_1(_solidus_2(_a, _max_1(_abs_1(_a))));
    let _c = _caseOf_2(
      _m,
      _Record_1([[
        "Half",
        sl.annotateFunction(function () {
          /* Statements */
          return _first_2(_b, _solidusSolidus_2(_n, 2n));
        }, []),
      ], [
        "Centered",
        sl.annotateFunction(function () {
          /* Statements */
          return _fftShift_1(_b);
        }, []),
      ]]),
    );
    let _d = _abs_1(_max_2(_c, _times_2(1.0, _power_2(10.0, -6.0))));
    let _e = _caseOf_2(
      _s,
      _Record_1([[
        "Linear",
        sl.annotateFunction(function () {
          /* Statements */
          return _d;
        }, []),
      ], [
        "Logarithmic",
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(20.0, _log_2(_d, 10n));
        }, []),
      ]]),
    );
    return _linePlot_1(_e);
  }, ["x", "n", "m", "s"]),
], [
  ["fftPlot"],
  ["x"],
  "eyA6eCB8CgkJeC5mZnRQbG90KHguc2l6ZS5uZXh0UG93ZXJPZlR3bykKCX0=",
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _fftPlot_2(_x, _nextPowerOfTwo_1(_size_1(_x)));
  }, ["x"]),
], [
  ["graphPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5uZXN0LlBsb3QoJ2dyYXBoJywgKG1ldGhvZDogJ25lYXRvJykpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Plot_3(_nest_1(_self), "graph", _Record_1([["method", "neato"]]));
  }, ["self"]),
], [
  ["histogramListPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtiLCB5XSA9IHNlbGY7CgkJbGV0IHggPSBiLmFkamFjZW50UGFpcnNDb2xsZWN0IHsgOmkgOmogfAoJCQlpICsgKChqIC0gaSkgLyAyLjApCgkJfTsKCQlbeCwgeV0udHJhbnNwb3NlLmRpc2NyZXRlUGxvdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar13 = _assertIsOfSize_2(_self, 2n);
    let _b = _at_2(__SplVar13, 1n);
    let _y = _at_2(__SplVar13, 2n);
    let _x = _adjacentPairsCollect_2(
      _b,
      sl.annotateFunction(function (_i, _j) {
        /* Statements */
        return _plusSign_2(_i, _solidus_2(_hyphenMinus_2(_j, _i), 2.0));
      }, ["i", "j"]),
    );
    return _discretePlot_1(_transpose_1([_x, _y]));
  }, ["self"]),
], [
  ["histogramPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oaXN0b2dyYW1MaXN0Lmhpc3RvZ3JhbUxpc3RQbG90Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _histogramListPlot_1(_histogramList_1(_self));
  }, ["self"]),
], [
  ["histogramPlot"],
  ["self", "binSpecification"],
  "eyA6c2VsZiA6YmluU3BlY2lmaWNhdGlvbiB8CgkJc2VsZi5oaXN0b2dyYW1MaXN0KGJpblNwZWNpZmljYXRpb24pLmhpc3RvZ3JhbUxpc3RQbG90Cgl9",
  sl.annotateFunction(function (_self, _binSpecification) {
    /* Statements */
    return _histogramListPlot_1(_histogramList_2(_self, _binSpecification));
  }, ["self", "binSpecification"]),
], [
  ["intervalPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBzZWxmLmNvbGxlY3QobWluLzEpLm1pbjsKCQlsZXQgYiA9IHNlbGYuY29sbGVjdChtYXgvMSkubWF4OwoJCWxldCBjID0gKGIgLSBhKS5hYnM7CgkJbGV0IGsgPSBzZWxmLnNpemU7CgkJKHNlbGYgLyBjKS53aXRoSW5kZXhDb2xsZWN0IHsgOnkgOmkgfAoJCQlsZXQgeCA9IChpIC8gaykgKiAxLjYxODsKCQkJWwoJCQkJUG9pbnRbeCB5Lm1lZGlhbl0sCgkJCQlMaW5lW3ggeS5taW47IHggeS5tYXhdCgkJCV0KCQl9LkxpbmVEcmF3aW5nCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _min_1(_collect_2(_self, _min_1));
    let _b = _max_1(_collect_2(_self, _max_1));
    let _c = _abs_1(_hyphenMinus_2(_b, _a));
    let _k = _size_1(_self);
    return _LineDrawing_1(
      _withIndexCollect_2(
        _solidus_2(_self, _c),
        sl.annotateFunction(function (_y, _i) {
          /* Statements */
          let _x = _asterisk_2(_solidus_2(_i, _k), 1.618);
          return [
            _Point_1([_x, _median_1(_y)]),
            _Line_1([[_x, _min_1(_y)], [_x, _max_1(_y)]]),
          ];
        }, ["y", "i"]),
      ),
    );
  }, ["self"]),
], [
  ["lagPlot"],
  ["self", "d"],
  "eyA6c2VsZiA6ZCB8CgkJbGV0IGsgPSBzZWxmLnNpemU7CgkJbGV0IG4gPSBrIC0gZDsKCQlsZXQgeSA9IHNlbGYuY29weUZyb21UbygxTCwgbik7CgkJbGV0IHggPSBzZWxmLmNvcHlGcm9tVG8oMUwgKyBkLCBrKTsKCQlbeCwgeV0udHJhbnNwb3NlLnNjYXR0ZXJQbG90Cgl9",
  sl.annotateFunction(function (_self, _d) {
    /* Statements */
    let _k = _size_1(_self);
    let _n = _hyphenMinus_2(_k, _d);
    let _y = _copyFromTo_3(_self, 1n, _n);
    let _x = _copyFromTo_3(_self, _plusSign_2(1n, _d), _k);
    return _scatterPlot_1(_transpose_1([_x, _y]));
  }, ["self", "d"]),
], [
  ["linePlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlZFN3aXRjaGluZ1Bsb3QoJ2xpbmUnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typedSwitchingPlot_2(_self, "line");
  }, ["self"]),
], [
  ["longitudinalWavePlot"],
  ["yCoordinates", "displacement"],
  "eyA6eUNvb3JkaW5hdGVzIDpkaXNwbGFjZW1lbnQgfAoJCWxldCB3ID0gMTBMOwoJCWxldCBoID0gMkw7CgkJbGV0IGsgPSB5Q29vcmRpbmF0ZXMuc2l6ZTsKCQlsZXQgeEluY3JlbWVudCA9IHcgLyBrOwoJCWxldCB4RXF1aWxpYnJpdW0gPSBrLmFyaXRobWV0aWNQcm9ncmVzc2lvbigwLjAsIHhJbmNyZW1lbnQpOwoJCWxldCB4RGlzcGxhY2VtZW50cyA9IHlDb29yZGluYXRlcyAqIGRpc3BsYWNlbWVudCAqICh4SW5jcmVtZW50IC8gMi4wKTsKCQlsZXQgeENvb3JkaW5hdGVzID0geEVxdWlsaWJyaXVtICsgeERpc3BsYWNlbWVudHM7CgkJWwoJCQl4Q29vcmRpbmF0ZXMuY29sbGVjdCB7IDp4IHwKCQkJCUxpbmVbeCAwLjA7IHggaF0KCQkJfQoJCV0uTGluZURyYXdpbmcoCgkJCSgKCQkJCWhlaWdodDogMzUuMAoJCQkpCgkJKQoJfQ==",
  sl.annotateFunction(function (_yCoordinates, _displacement) {
    /* Statements */
    let _w = 10n;
    let _h = 2n;
    let _k = _size_1(_yCoordinates);
    let _xIncrement = _solidus_2(_w, _k);
    let _xEquilibrium = _arithmeticProgression_3(_k, 0.0, _xIncrement);
    let _xDisplacements = _asterisk_2(
      _asterisk_2(_yCoordinates, _displacement),
      _solidus_2(_xIncrement, 2.0),
    );
    let _xCoordinates = _plusSign_2(_xEquilibrium, _xDisplacements);
    return _LineDrawing_2([
      _collect_2(
        _xCoordinates,
        sl.annotateFunction(function (_x) {
          /* Statements */
          return _Line_1([[_x, 0.0], [_x, _h]]);
        }, ["x"]),
      ),
    ], _Record_1([["height", 35.0]]));
  }, ["yCoordinates", "displacement"]),
], [
  ["longitudinalWavePlot"],
  ["yCoordinates"],
  "eyA6eUNvb3JkaW5hdGVzIHwKCQlsb25naXR1ZGluYWxXYXZlUGxvdCh5Q29vcmRpbmF0ZXMsIDEuMCkKCX0=",
  sl.annotateFunction(function (_yCoordinates) {
    /* Statements */
    return _longitudinalWavePlot_2(_yCoordinates, 1.0);
  }, ["yCoordinates"]),
], [
  ["matrixPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJW0Zsb2F0KHNlbGYpXS5QbG90KCdtYXRyaXgnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Plot_2([_Float_1(_self)], "matrix");
  }, ["self"]),
], [
  ["periodogramPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wZXJpb2RvZ3JhbUFycmF5CgkJLnRha2Uoc2VsZi5zaXplIC8vIDIpCgkJLmxvZwoJCS5saW5lUGxvdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _linePlot_1(
      _log_1(
        _take_2(
          _periodogramArray_1(_self),
          _solidusSolidus_2(_size_1(_self), 2n),
        ),
      ),
    );
  }, ["self"]),
], [
  ["pianoRollPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFttLCBuXSA9IHNlbGYuc2hhcGU7CgkJKG4gPj0gM0wpLmlmIHsKCQkJbGV0IHRNYXggPSBzZWxmLmluamVjdEludG8oMC4wKSB7IDp6IDplYWNoIHwKCQkJCXoubWF4KGVhY2hbMV0gKyBlYWNoWzJdKQoJCQl9OwoJCQlsZXQgdFNjYWxlID0gMTAwLjAgLyB0TWF4Lm1heCgyMC4wKTsKCQkJbGV0IHIgPSBzZWxmLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQlsZXQgW3QsIGQsIHBdID0gZWFjaDsKCQkJCVJlY3RhbmdsZSgKCQkJCQlbdCAqIHRTY2FsZSwgcF0sCgkJCQkJWyh0ICsgZCkgKiB0U2NhbGUsIHAgKyAxLjBdCgkJCQkpCgkJCX07CgkJCVsKCQkJCVsKCQkJCQlbMC4wLCAzMi4wXSwKCQkJCQlbMC4wLCA2MC4wXSwKCQkJCQlbMC4wLCA4NC4wXSwKCQkJCQlbdE1heCAqIHRTY2FsZSwgNjAuMF0KCQkJCV0uUG9pbnRDbG91ZCwKCQkJCXIKCQkJXS5MaW5lRHJhd2luZwoJCX0gewoJCQlzZWxmLmVycm9yKCdwaWFub1JvbGxQbG90OiBub3QgYXQgbGVhc3QgdGhyZWUtY29sdW1uIG1hdHJpeCcpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar14 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _m = _at_2(__SplVar14, 1n);
    let _n = _at_2(__SplVar14, 2n);
    return _if_3(
      _greaterThanSignEqualsSign_2(_n, 3n),
      sl.annotateFunction(function () {
        /* Statements */
        let _tMax = _injectInto_3(
          _self,
          0.0,
          sl.annotateFunction(function (_z, _each) {
            /* Statements */
            return _max_2(_z, _plusSign_2(_at_2(_each, 1n), _at_2(_each, 2n)));
          }, ["z", "each"]),
        );
        let _tScale = _solidus_2(100.0, _max_2(_tMax, 20.0));
        let _r = _collect_2(
          _self,
          sl.annotateFunction(function (_each) {
            /* Statements */
            let __SplVar15 = _assertIsOfSize_2(_each, 3n);
            let _t = _at_2(__SplVar15, 1n);
            let _d = _at_2(__SplVar15, 2n);
            let _p = _at_2(__SplVar15, 3n);
            return _Rectangle_2([_asterisk_2(_t, _tScale), _p], [
              _asterisk_2(_plusSign_2(_t, _d), _tScale),
              _plusSign_2(_p, 1.0),
            ]);
          }, ["each"]),
        );
        return _LineDrawing_1([
          _PointCloud_1([[0.0, 32.0], [0.0, 60.0], [0.0, 84.0], [
            _asterisk_2(_tMax, _tScale),
            60.0,
          ]]),
          _r,
        ]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(
          _self,
          "pianoRollPlot: not at least three-column matrix",
        );
      }, []),
    );
  }, ["self"]),
], [
  ["poincarePlot"],
  ["x", "n"],
  "eyA6eCA6biB8CgkJbGV0IG0gPSB4LnNpemUgLSBuOwoJCTFMLnRvQ29sbGVjdChtKSB7IDppIHwKCQkJW3hbaV0sIHhbaSArIG5dXQoJCX0uc2NhdHRlclBsb3QKCX0=",
  sl.annotateFunction(function (_x, _n) {
    /* Statements */
    let _m = _hyphenMinus_2(_size_1(_x), _n);
    return _scatterPlot_1(
      _toCollect_3(
        1n,
        _m,
        sl.annotateFunction(function (_i) {
          /* Statements */
          return [_at_2(_x, _i), _at_2(_x, _plusSign_2(_i, _n))];
        }, ["i"]),
      ),
    );
  }, ["x", "n"]),
], [
  ["poincarePlot"],
  ["x"],
  "eyA6eCB8CgkJeC5wb2luY2FyZVBsb3QoMUwpCgl9",
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _poincarePlot_2(_x, 1n);
  }, ["x"]),
], [
  ["pointLinePlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlZFN3aXRjaGluZ1Bsb3QoJ3BvaW50TGluZScpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typedSwitchingPlot_2(_self, "pointLine");
  }, ["self"]),
], [
  ["polarPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGsgPSBzZWxmLnJhbms7CgkJKGsgPSAyTCkuaWYgewoJCQlzZWxmLmNvbGxlY3QoZnJvbVBvbGFyQ29vcmRpbmF0ZXMvMSkubGluZVBsb3QKCQl9IHsKCQkJKGsgPSAzTCkuaWYgewoJCQkJc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJCWVhY2guY29sbGVjdChmcm9tUG9sYXJDb29yZGluYXRlcy8xKQoJCQkJfS5saW5lUGxvdAoJCQl9IHsKCQkJCXNlbGYuZXJyb3IoJ3BvbGFyUGxvdCcpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _k = _rank_1(_self);
    return _if_3(
      _equalsSign_2(_k, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _linePlot_1(_collect_2(_self, _fromPolarCoordinates_1));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_k, 3n),
          sl.annotateFunction(function () {
            /* Statements */
            return _linePlot_1(
              _collect_2(
                _self,
                sl.annotateFunction(function (_each) {
                  /* Statements */
                  return _collect_2(_each, _fromPolarCoordinates_1);
                }, ["each"]),
              ),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "polarPlot");
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["quantilePlot"],
  ["self", "aProbabilityDistribution"],
  "eyA6c2VsZiA6YVByb2JhYmlsaXR5RGlzdHJpYnV0aW9uIHwKCQlzZWxmLnF1YW50aWxlUGxvdERhdGEoYVByb2JhYmlsaXR5RGlzdHJpYnV0aW9uKS5zY2F0dGVyUGxvdAoJfQ==",
  sl.annotateFunction(function (_self, _aProbabilityDistribution) {
    /* Statements */
    return _scatterPlot_1(
      _quantilePlotData_2(_self, _aProbabilityDistribution),
    );
  }, ["self", "aProbabilityDistribution"]),
], [
  ["quantilePlotData"],
  ["self", "aProbabilityDistribution"],
  "eyA6c2VsZiA6YVByb2JhYmlsaXR5RGlzdHJpYnV0aW9uIHwKCQlsZXQgayA9IHNlbGYuc2l6ZTsKCQlsZXQgeSA9IHNlbGYuc29ydDsKCQlsZXQgcS8xID0gYVByb2JhYmlsaXR5RGlzdHJpYnV0aW9uLnF1YW50aWxlRnVuY3Rpb247CgkJbGV0IHggPSAoMC4wIC0tIDEuMCkuZGlzY3JldGl6ZShrLCBxLzEpOwoJCWxldCByID0geS5taW5NYXg7CgkJbGV0IGkgPSAoclsxXSAtLSByWzJdKS5kaXNjcmV0aXplKDUwTCkuTGlzdDsKCQlbCgkJCVt4LCB5XS50cmFuc3Bvc2UsCgkJCVtpLCBpXS50cmFuc3Bvc2UKCQldCgl9",
  sl.annotateFunction(function (_self, _aProbabilityDistribution) {
    /* Statements */
    let _k = _size_1(_self);
    let _y = _sort_1(_self);
    let _q_1 = _quantileFunction_1(_aProbabilityDistribution);
    sl.splArityCheck(_q_1, 1, "Initializer: _q_1");
    let _x = _discretize_3(_hyphenMinusHyphenMinus_2(0.0, 1.0), _k, _q_1);
    let _r = _minMax_1(_y);
    let _i = _List_1(
      _discretize_2(
        _hyphenMinusHyphenMinus_2(_at_2(_r, 1n), _at_2(_r, 2n)),
        50n,
      ),
    );
    return [_transpose_1([_x, _y]), _transpose_1([_i, _i])];
  }, ["self", "aProbabilityDistribution"]),
], [
  ["reliefPlot"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJbGV0IFttLCBuXSA9IHNlbGYuc2hhcGU7CgkJbGV0IFt6MCwgejFdID0gc2VsZi5kZWVwTWluTWF4OwoJCWxldCBjb2xvdXJGdW5jdGlvbiA9IHsgOnogfAoJCQlbeiwgMC43NSwgMC43NV0uaHNsVG9SZ2IKCQl9OwoJCWxldCBkYXRhID0geyA6aSA6aiB8CgkJCXNlbGZbaV1bal0KCQkJLnJlc2NhbGUoW3owLCB6MV0sIFswLjAsIDEuMF0pCgkJCS5jb2xvdXJGdW5jdGlvbgoJCX0udGFibGUoMUwudG8obSksIDFMLnRvKG4pKTsKCQlvcHRpb25zWydkYXRhUmV2ZXJzZWQnXS5pZkZhbHNlIHsKCQkJZGF0YS5yZXZlcnNlCgkJfTsKCQlkYXRhLkltYWdlCgl9",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    let __SplVar16 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _m = _at_2(__SplVar16, 1n);
    let _n = _at_2(__SplVar16, 2n);
    let __SplVar17 = _assertIsOfSize_2(_deepMinMax_1(_self), 2n);
    let _z0 = _at_2(__SplVar17, 1n);
    let _z1 = _at_2(__SplVar17, 2n);
    let _colourFunction_1 = sl.annotateFunction(function (_z) {
      /* Statements */
      return _hslToRgb_1([_z, 0.75, 0.75]);
    }, ["z"]);
    sl.splArityCheck(_colourFunction_1, 1, "Initializer: _colourFunction_1");
    let _data = _table_3(
      sl.annotateFunction(function (_i, _j) {
        /* Statements */
        return _colourFunction_1(
          _rescale_3(_at_2(_at_2(_self, _i), _j), [_z0, _z1], [0.0, 1.0]),
        );
      }, ["i", "j"]),
      _to_2(1n, _m),
      _to_2(1n, _n),
    );
    _ifFalse_2(
      _at_2(_options, "dataReversed"),
      sl.annotateFunction(function () {
        /* Statements */
        return _reverse_1(_data);
      }, []),
    );
    return _Image_1(_data);
  }, ["self", "options"]),
], [
  ["reliefPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWxpZWZQbG90KAoJCQkoCgkJCQlkYXRhUmV2ZXJzZWQ6IGZhbHNlCgkJCSkKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _reliefPlot_2(_self, _Record_1([["dataReversed", false]]));
  }, ["self"]),
], [
  ["runSequencePlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCXNlbGYuc2NhdHRlclBsb3QKCQl9IHsKCQkJc2VsZi5lcnJvcigncnVuU2VxdWVuY2VQbG90OiBpbnZhbGlkIGRhdGEnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _scatterPlot_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "runSequencePlot: invalid data");
      }, []),
    );
  }, ["self"]),
], [
  ["scatterPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlZFN3aXRjaGluZ1Bsb3QoJ3NjYXR0ZXInKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typedSwitchingPlot_2(_self, "scatter");
  }, ["self"]),
], [
  ["segmentPlotData"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlsZXQgc2VnbWVudCA9IFtdOwoJCXNlbGYuZG8geyA6cHJlIHwKCQkJbGV0IFtpLCB4XSA9IHByZTsgLyogTWlzc2luZyB2YWx1ZXMgYXJlIGFscmVhZHkgY29lcmNlZCB0byBOYU4gKi8KCQkJbGV0IHBvc3QgPSBbaSwgYUZ1bmN0aW9uKHgpXTsKCQkJcG9zdC5hbGxUcnVlKGlzRmluaXRlLzEpLm5vdC5pZiB7CgkJCQlzZWdtZW50LmlzRW1wdHkuaWZGYWxzZSB7CgkJCQkJYW5zd2VyLmFkZCEoc2VnbWVudCk7CgkJCQkJc2VnbWVudCA6PSBbXQoJCQkJfQoJCQl9IHsKCQkJCXNlZ21lbnQuYWRkIShwb3N0KQoJCQl9CgkJfTsKCQlzZWdtZW50LmlzRW1wdHkuaWZGYWxzZSB7CgkJCWFuc3dlci5hZGQhKHNlZ21lbnQpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _answer = [];
    let _segment = [];
    _do_2(
      _self,
      sl.annotateFunction(function (_pre) {
        /* Statements */
        let __SplVar18 = _assertIsOfSize_2(_pre, 2n);
        let _i = _at_2(__SplVar18, 1n);
        let _x = _at_2(__SplVar18, 2n);
        let _post = [_i, _aFunction_1(_x)];
        return _if_3(
          _not_1(_allTrue_2(_post, _isFinite_1)),
          sl.annotateFunction(function () {
            /* Statements */
            return _ifFalse_2(
              _isEmpty_1(_segment),
              sl.annotateFunction(function () {
                /* Statements */
                _addInPlace_2(_answer, _segment);
                return _segment = [];
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_segment, _post);
          }, []),
        );
      }, ["pre"]),
    );
    _ifFalse_2(
      _isEmpty_1(_segment),
      sl.annotateFunction(function () {
        /* Statements */
        return _addInPlace_2(_answer, _segment);
      }, []),
    );
    return _answer;
  }, ["self", "aFunction/1"]),
], [
  ["signalPlot"],
  ["y", "i"],
  "eyA6eSA6aSB8CgkJKAoJCQlkYXRhOiB5LAoJCQlkb21haW46IGksCgkJCXBsb3RUeXBlOiAnTGluZScKCQkpLnNpZ25hbFBsb3QKCX0=",
  sl.annotateFunction(function (_y, _i) {
    /* Statements */
    return _signalPlot_1(
      _Record_1([["data", _y], ["domain", _i], ["plotType", "Line"]]),
    );
  }, ["y", "i"]),
], [
  ["signalPlot"],
  ["y"],
  "eyA6eSB8CgkJeS5zaWduYWxQbG90KC0xLjAgLS0gMS4wKQoJfQ==",
  sl.annotateFunction(function (_y) {
    /* Statements */
    return _signalPlot_2(_y, _hyphenMinusHyphenMinus_2(-1.0, 1.0));
  }, ["y"]),
], [
  ["spectralPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGsgPSBzZWxmLnNpemU7CgkJbGV0IHIgPSAoMC4wMjUgKiBrKS5yb3VuZDsKCQlsZXQgbiA9IGsubmV4dFBvd2VyT2ZUd287CgkJbGV0IGQgPSBzZWxmLnBhZFJpZ2h0KFtuXSwgMC4wKTsKCQlsZXQgcCA9IChkLmZmdCAvIG4uRikudGFrZShuIC8vIDIpLmFic1NxdWFyZTsKCQlwWzFMXSA6PSAwLjA7CgkJKHAgKiAxMC4wKS5nYXVzc2lhbkZpbHRlcihyKS5saW5lUGxvdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _k = _size_1(_self);
    let _r = _round_1(_asterisk_2(0.025, _k));
    let _n = _nextPowerOfTwo_1(_k);
    let _d = _padRight_3(_self, [_n], 0.0);
    let _p = _absSquare_1(
      _take_2(_solidus_2(_fft_1(_d), _F_1(_n)), _solidusSolidus_2(_n, 2n)),
    );
    _putInPlace_3(_p, 1n, 0.0);
    return _linePlot_1(_gaussianFilter_2(_asterisk_2(_p, 10.0), _r));
  }, ["self"]),
], [
  ["stackedListPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGxldmVsID0gc2VsZlsxTF07CgkJbGV0IGRhdGEgPSBbbGV2ZWwuY29weV07CgkJMkwudG9EbyhzZWxmLnNpemUpIHsgOmkgfAoJCQlsZXZlbCA6PSBsZXZlbCArIHNlbGZbaV07CgkJCWRhdGEuYWRkIShsZXZlbC5jb3B5KQoJCX07CgkJZGF0YS5saW5lUGxvdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _level = _at_2(_self, 1n);
    let _data = [_copy_1(_level)];
    _toDo_3(
      2n,
      _size_1(_self),
      sl.annotateFunction(function (_i) {
        /* Statements */
        _level = _plusSign_2(_level, _at_2(_self, _i));
        return _addInPlace_2(_data, _copy_1(_level));
      }, ["i"]),
    );
    return _linePlot_1(_data);
  }, ["self"]),
], [
  ["stepPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdGVwUGxvdExpbmVEYXRhLmxpbmVQbG90Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _linePlot_1(_stepPlotLineData_1(_self));
  }, ["self"]),
], [
  ["stepPlotLineData"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCWxldCBhbnN3ZXIgPSBbXTsKCQkJc2VsZi53aXRoSW5kZXhEbyB7IDplYWNoIDppbmRleCB8CgkJCQlhbnN3ZXIuYWRkIShbaW5kZXgsIGVhY2hdKTsKCQkJCWFuc3dlci5hZGQhKFtpbmRleCArIDFMLCBlYWNoXSkKCQkJfTsKCQkJYW5zd2VyCgkJfSB7CgkJCXNlbGYuaXNNYXRyaXguaWYgewoJCQkJbGV0IFttLCBuXSA9IHNlbGYuc2hhcGU7CgkJCQkobiA9IDJMKS5pZiB7CgkJCQkJbGV0IHgxID0gc2VsZlsxTF1bMUxdOwoJCQkJCWxldCBhbnN3ZXIgPSBbXTsKCQkJCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQkJCQlsZXQgW3gyLCB5XSA9IGVhY2g7CgkJCQkJCWFuc3dlci5hZGQhKFt4MSwgeV0pOwoJCQkJCQlhbnN3ZXIuYWRkIShbeDIsIHldKTsKCQkJCQkJeDEgOj0geDIKCQkJCQl9OwoJCQkJCWFuc3dlcgoJCQkJfSB7CgkJCQkJc2VsZi5jb2xsZWN0KHN0ZXBQbG90TGluZURhdGEvMSkKCQkJCX0KCQkJfSB7CgkJCQlzZWxmLmNvbGxlY3Qoc3RlcFBsb3RMaW5lRGF0YS8xKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = [];
        _withIndexDo_2(
          _self,
          sl.annotateFunction(function (_each, _index) {
            /* Statements */
            _addInPlace_2(_answer, [_index, _each]);
            return _addInPlace_2(_answer, [_plusSign_2(_index, 1n), _each]);
          }, ["each", "index"]),
        );
        return _answer;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isMatrix_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            let __SplVar19 = _assertIsOfSize_2(_shape_1(_self), 2n);
            let _m = _at_2(__SplVar19, 1n);
            let _n = _at_2(__SplVar19, 2n);
            return _if_3(
              _equalsSign_2(_n, 2n),
              sl.annotateFunction(function () {
                /* Statements */
                let _x1 = _at_2(_at_2(_self, 1n), 1n);
                let _answer = [];
                _do_2(
                  _self,
                  sl.annotateFunction(function (_each) {
                    /* Statements */
                    let __SplVar20 = _assertIsOfSize_2(_each, 2n);
                    let _x2 = _at_2(__SplVar20, 1n);
                    let _y = _at_2(__SplVar20, 2n);
                    _addInPlace_2(_answer, [_x1, _y]);
                    _addInPlace_2(_answer, [_x2, _y]);
                    return _x1 = _x2;
                  }, ["each"]),
                );
                return _answer;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _collect_2(_self, _stepPlotLineData_1);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _collect_2(_self, _stepPlotLineData_1);
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["surfacePlot"],
  ["self", "k", "aFunction/2"],
  "eyA6c2VsZiA6ayA6YUZ1bmN0aW9uLzIgfAoJCWxldCBbdSwgdl0gPSBzZWxmOwoJCWxldCBbbSwgbl0gPSBrOwoJCWxldCBpID0gKHUubWluIC0tIHUubWF4KS5zdWJkaXZpZGUobSk7CgkJbGV0IGogPSAodi5taW4gLS0gdi5tYXgpLnN1YmRpdmlkZShuKTsKCQl0YWJsZShhRnVuY3Rpb24vMiwgaSwgaikuc3VyZmFjZVBsb3QKCX0=",
  sl.annotateFunction(function (_self, _k, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _k, _aFunction_2",
    ); /* Statements */
    let __SplVar21 = _assertIsOfSize_2(_self, 2n);
    let _u = _at_2(__SplVar21, 1n);
    let _v = _at_2(__SplVar21, 2n);
    let __SplVar22 = _assertIsOfSize_2(_k, 2n);
    let _m = _at_2(__SplVar22, 1n);
    let _n = _at_2(__SplVar22, 2n);
    let _i = _subdivide_2(
      _hyphenMinusHyphenMinus_2(_min_1(_u), _max_1(_u)),
      _m,
    );
    let _j = _subdivide_2(
      _hyphenMinusHyphenMinus_2(_min_1(_v), _max_1(_v)),
      _n,
    );
    return _surfacePlot_1(_table_3(_aFunction_2, _i, _j));
  }, ["self", "k", "aFunction/2"]),
], [
  ["surfacePlot"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYuc3VyZmFjZVBsb3QoWzE1TCAxNUxdLCBhRnVuY3Rpb24vMikKCX0=",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    return _surfacePlot_3(_self, [15n, 15n], _aFunction_2);
  }, ["self", "aFunction/2"]),
], [
  ["surfacePlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc01hdHJpeC5pZiB7CgkJCWxldCBbbSwgbl0gPSBzZWxmLnNoYXBlOwoJCQl7IDppIDpqIHwKCQkJCVtpLCBqLCBzZWxmW2ldW2pdXQoJCQl9LnRhYmxlKDFMLnRvKG0pLCAxTC50byhuKSkuc3VyZmFjZVBsb3QKCQl9IHsKCQkJbGV0IFttLCBuLCBfXSA9IHNlbGYuc2hhcGU7CgkJCWxldCBwID0gMUwudG9Db2xsZWN0KG0pIHsgOmkgfAoJCQkJMUwudG9Db2xsZWN0KG4pIHsgOmogfAoJCQkJCXNlbGZbaV1bal0KCQkJCX0KCQkJfTsKCQkJbGV0IHEgPSAxTC50b0NvbGxlY3QobikgeyA6aiB8CgkJCQkxTC50b0NvbGxlY3QobSkgeyA6aSB8CgkJCQkJc2VsZltpXVtqXQoJCQkJfQoJCQl9OwoJCQkocCArKyBxKS5saW5lUGxvdAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isMatrix_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar23 = _assertIsOfSize_2(_shape_1(_self), 2n);
        let _m = _at_2(__SplVar23, 1n);
        let _n = _at_2(__SplVar23, 2n);
        return _surfacePlot_1(_table_3(
          sl.annotateFunction(function (_i, _j) {
            /* Statements */
            return [_i, _j, _at_2(_at_2(_self, _i), _j)];
          }, ["i", "j"]),
          _to_2(1n, _m),
          _to_2(1n, _n),
        ));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar24 = _assertIsOfSize_2(_shape_1(_self), 3n);
        let _m = _at_2(__SplVar24, 1n);
        let _n = _at_2(__SplVar24, 2n);
        let __SplUnused48 = _at_2(__SplVar24, 3n);
        let _p = _toCollect_3(
          1n,
          _m,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _toCollect_3(
              1n,
              _n,
              sl.annotateFunction(function (_j) {
                /* Statements */
                return _at_2(_at_2(_self, _i), _j);
              }, ["j"]),
            );
          }, ["i"]),
        );
        let _q = _toCollect_3(
          1n,
          _n,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _toCollect_3(
              1n,
              _m,
              sl.annotateFunction(function (_i) {
                /* Statements */
                return _at_2(_at_2(_self, _i), _j);
              }, ["i"]),
            );
          }, ["j"]),
        );
        return _linePlot_1(_plusSignPlusSign_2(_p, _q));
      }, []),
    );
  }, ["self"]),
], [
  ["timelinePlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCVtzZWxmXS50aW1lbGluZVBsb3QKCQl9IHsKCQkJbGV0IHgwID0gc2VsZi5kZWVwTWluOwoJCQlsZXQgeDEgPSBzZWxmLmRlZXBNYXg7CgkJCWxldCBrID0gc2VsZi5zaXplOwoJCQlsZXQgeTAgPSAoKHgxIC0geDApIC8gNC4wKS5tYXgoayk7CgkJCWxldCBwID0gW1t4MCwgayArIDIuMF1dOwoJCQkxTC50b0RvKGspIHsgOmkgfAoJCQkJc2VsZltpXS5kbyB7IDp4IHwKCQkJCQlwLmFkZCEoW3gsIGldKQoJCQkJfQoJCQl9OwoJCQlwLnNjYXR0ZXJQbG90CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _timelinePlot_1([_self]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _x0 = _deepMin_1(_self);
        let _x1 = _deepMax_1(_self);
        let _k = _size_1(_self);
        let _y0 = _max_2(_solidus_2(_hyphenMinus_2(_x1, _x0), 4.0), _k);
        let _p = [[_x0, _plusSign_2(_k, 2.0)]];
        _toDo_3(
          1n,
          _k,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _do_2(
              _at_2(_self, _i),
              sl.annotateFunction(function (_x) {
                /* Statements */
                return _addInPlace_2(_p, [_x, _i]);
              }, ["x"]),
            );
          }, ["i"]),
        );
        return _scatterPlot_1(_p);
      }, []),
    );
  }, ["self"]),
], [
  ["typedPlot"],
  ["self", "format"],
  "eyA6c2VsZiBGbG9hdElycmVndWxhckFycmF5IDpmb3JtYXQgfAoJCXNlbGYuaXNWZWN0b3IuaWYgewoJCQlbc2VsZl0udHlwZWRWZWN0b3JQbG90KGZvcm1hdCkKCQl9IHsKCQkJc2VsZi5pc0NvbHVtblZlY3Rvci5pZiB7CgkJCQlbc2VsZi5jYXRlbmF0ZV0udHlwZWRWZWN0b3JQbG90KGZvcm1hdCkKCQkJfSB7CgkJCQlzZWxmLmlzRmxvYXRNYXRyaXguaWYgewoJCQkJCWxldCBbbSwgbl0gPSBzZWxmLnNoYXBlOwoJCQkJCShuIDw9IDNMKS5pZiB7CgkJCQkJCVtzZWxmXS5QbG90KGZvcm1hdCkKCQkJCQl9IHsKCQkJCQkJc2VsZi50eXBlZFZlY3RvclBsb3QoZm9ybWF0KQoJCQkJCX0KCQkJCX0gewoJCQkJCXNlbGYuUGxvdChmb3JtYXQpCgkJCQl9CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _format) {
    /* Statements */
    _self = _FloatIrregularArray_1(_self);
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _typedVectorPlot_2([_self], _format);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isColumnVector_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _typedVectorPlot_2([_catenate_1(_self)], _format);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isFloatMatrix_1(_self),
              sl.annotateFunction(function () {
                /* Statements */
                let __SplVar25 = _assertIsOfSize_2(_shape_1(_self), 2n);
                let _m = _at_2(__SplVar25, 1n);
                let _n = _at_2(__SplVar25, 2n);
                return _if_3(
                  _lessThanSignEqualsSign_2(_n, 3n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _Plot_2([_self], _format);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _typedVectorPlot_2(_self, _format);
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _Plot_2(_self, _format);
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "format"]),
], [
  ["typedSwitchingPlot"],
  ["self", "format"],
  "eyA6c2VsZiA6Zm9ybWF0IHwKCQlzZWxmLmlzQXJyYXkuaWYgewoJCQlzZWxmLnR5cGVkUGxvdChmb3JtYXQpCgkJfSB7CgkJCXNlbGYuYWxsU2F0aXNmeShpc1ZlY3Rvci8xKS5pZiB7CgkJCQlzZWxmLnR5cGVkVmVjdG9yUGxvdChmb3JtYXQpCgkJCX0gewoJCQkJc2VsZi50eXBlZFBsb3QoZm9ybWF0KQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _format) {
    /* Statements */
    return _if_3(
      _isArray_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _typedPlot_2(_self, _format);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _allSatisfy_2(_self, _isVector_1),
          sl.annotateFunction(function () {
            /* Statements */
            return _typedVectorPlot_2(_self, _format);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _typedPlot_2(_self, _format);
          }, []),
        );
      }, []),
    );
  }, ["self", "format"]),
], [
  ["typedVectorPlot"],
  ["self", "format"],
  "eyA6c2VsZiA6Zm9ybWF0IHwKCQlzZWxmLmFsbFNhdGlzZnkoaXNWZWN0b3IvMSkuaWYgewoJCQlzZWxmLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQllYWNoLndpdGhJbmRleENvbGxlY3QgeyA6eSA6eCB8CgkJCQkJW3gsIHldCgkJCQl9CgkJCX0uUGxvdChmb3JtYXQpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ3R5cGVkVmVjdG9yUGxvdDogaW52YWxpZCBkYXRhJykKCQl9Cgl9",
  sl.annotateFunction(function (_self, _format) {
    /* Statements */
    return _if_3(
      _allSatisfy_2(_self, _isVector_1),
      sl.annotateFunction(function () {
        /* Statements */
        return _Plot_2(
          _collect_2(
            _self,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _withIndexCollect_2(
                _each,
                sl.annotateFunction(function (_y, _x) {
                  /* Statements */
                  return [_x, _y];
                }, ["y", "x"]),
              );
            }, ["each"]),
          ),
          _format,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "typedVectorPlot: invalid data");
      }, []),
    );
  }, ["self", "format"]),
]]);
_declareMethodList_3(["List", "Graph"], "Plot", [[
  ["Plot"],
  ["self", "format", "options"],
  "eyA6c2VsZiA6Zm9ybWF0IDpvcHRpb25zIHwKCQluZXdQbG90KCkuaW5pdGlhbGl6ZVNsb3RzKHNlbGYsIGZvcm1hdCwgb3B0aW9ucykKCX0=",
  sl.annotateFunction(function (_self, _format, _options) {
    /* Statements */
    return _initializeSlots_4(_newPlot_0(), _self, _format, _options);
  }, ["self", "format", "options"]),
], [
  ["Plot"],
  ["self", "format"],
  "eyA6c2VsZiA6Zm9ybWF0IHwKCQlQbG90KHNlbGYsIGZvcm1hdCwgUmVjb3JkKCkpCgl9",
  sl.annotateFunction(function (_self, _format) {
    /* Statements */
    return _Plot_3(_self, _format, _Record_0());
  }, ["self", "format"]),
]]);
_declareMethodList_3(["@Collection"], "Plot", [[
  ["discreteFunctionPlot"],
  ["domain", "functionOrFunctionList"],
  "eyA6ZG9tYWluIDpmdW5jdGlvbk9yRnVuY3Rpb25MaXN0IHwKCQlkb21haW4uZnVuY3Rpb25QbG90KAoJCQlmdW5jdGlvbk9yRnVuY3Rpb25MaXN0LAoJCQlkaXNjcmV0ZVBsb3QvMQoJCSkKCX0=",
  sl.annotateFunction(function (_domain, _functionOrFunctionList) {
    /* Statements */
    return _functionPlot_3(_domain, _functionOrFunctionList, _discretePlot_1);
  }, ["domain", "functionOrFunctionList"]),
], [
  ["functionPlot"],
  ["domain", "functionOrFunctionList", "plotter/1"],
  "eyA6ZG9tYWluIDpmdW5jdGlvbk9yRnVuY3Rpb25MaXN0IDpwbG90dGVyLzEgfAoJCWZ1bmN0aW9uT3JGdW5jdGlvbkxpc3QubmVzdC5jb2xsZWN0IHsgOmFGdW5jdGlvbi8xIHwKCQkJZG9tYWluLmNvbGxlY3QgeyA6eCB8CgkJCQlsZXQgeSA9IGFGdW5jdGlvbih4KTsKCQkJCVsKCQkJCQl7IHkuaXNMaXN0IH0gLT4gewoJCQkJCQl5CgkJCQkJfSwKCQkJCQl7IHkuaXNDb21wbGV4IH0gLT4gewoJCQkJCQl5LnJlYWxJbWFnaW5hcnkKCQkJCQl9LAoJCQkJCXsgeS5pc01pc3NpbmcgfSAtPiB7CgkJCQkJCXkKCQkJCQl9LAoJCQkJCXsgdHJ1ZSB9IC0+IHsKCQkJCQkJW3gsIHldCgkJCQkJfQoJCQkJXS53aGljaAoJCQl9CgkJfS5wbG90dGVyCgl9",
  sl.annotateFunction(function (_domain, _functionOrFunctionList, _plotter_1) {
    sl.splArityCheck(
      _plotter_1,
      1,
      "Function definition: _domain, _functionOrFunctionList, _plotter_1",
    ); /* Statements */
    return _plotter_1(
      _collect_2(
        _nest_1(_functionOrFunctionList),
        sl.annotateFunction(function (_aFunction_1) {
          sl.splArityCheck(
            _aFunction_1,
            1,
            "Function definition: _aFunction_1",
          ); /* Statements */
          return _collect_2(
            _domain,
            sl.annotateFunction(function (_x) {
              /* Statements */
              let _y = _aFunction_1(_x);
              return _which_1([
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _isList_1(_y);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _y;
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _isComplex_1(_y);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _realImaginary_1(_y);
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _isMissing_1(_y);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _y;
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return true;
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return [_x, _y];
                  }, []),
                ),
              ]);
            }, ["x"]),
          );
        }, ["aFunction/1"]),
      ),
    );
  }, ["domain", "functionOrFunctionList", "plotter/1"]),
], [
  ["functionPlot"],
  ["domain", "functionOrFunctionList"],
  "eyA6ZG9tYWluIDpmdW5jdGlvbk9yRnVuY3Rpb25MaXN0IHwKCQlkb21haW4uZnVuY3Rpb25QbG90KAoJCQlmdW5jdGlvbk9yRnVuY3Rpb25MaXN0LAoJCQlsaW5lUGxvdC8xCgkJKQoJfQ==",
  sl.annotateFunction(function (_domain, _functionOrFunctionList) {
    /* Statements */
    return _functionPlot_3(_domain, _functionOrFunctionList, _linePlot_1);
  }, ["domain", "functionOrFunctionList"]),
], [
  ["parametricPlot"],
  ["domain", "xFunction/1", "yFunction/1"],
  "eyA6ZG9tYWluIDp4RnVuY3Rpb24vMSA6eUZ1bmN0aW9uLzEgfAoJCWRvbWFpbi5jb2xsZWN0IHsgOnUgfAoJCQlsZXQgeCA9IHhGdW5jdGlvbih1KTsKCQkJbGV0IHkgPSB5RnVuY3Rpb24odSk7CgkJCVt4LCB5XQoJCX0ubGluZVBsb3QKCX0=",
  sl.annotateFunction(function (_domain, _xFunction_1, _yFunction_1) {
    sl.splArityCheck(
      _xFunction_1,
      1,
      "Function definition: _domain, _xFunction_1, _yFunction_1",
    );
    sl.splArityCheck(
      _yFunction_1,
      1,
      "Function definition: _domain, _xFunction_1, _yFunction_1",
    ); /* Statements */
    return _linePlot_1(_collect_2(
      _domain,
      sl.annotateFunction(function (_u) {
        /* Statements */
        let _x = _xFunction_1(_u);
        let _y = _yFunction_1(_u);
        return [_x, _y];
      }, ["u"]),
    ));
  }, ["domain", "xFunction/1", "yFunction/1"]),
], [
  ["polarPlot"],
  ["domain", "functionOrFunctionList"],
  "eyA6ZG9tYWluIDpmdW5jdGlvbk9yRnVuY3Rpb25MaXN0IHwKCQlsZXQgZnVuY3Rpb25MaXN0ID0gZnVuY3Rpb25PckZ1bmN0aW9uTGlzdC5uZXN0LmNvbGxlY3QgeyA6YUZ1bmN0aW9uLzEgfAoJCQl7IDp0IHwKCQkJCWxldCByID0gYUZ1bmN0aW9uKHQpOwoJCQkJW3IsIHRdLmZyb21Qb2xhckNvb3JkaW5hdGVzCgkJCX0KCQl9OwoJCWRvbWFpbi5mdW5jdGlvblBsb3QoZnVuY3Rpb25MaXN0KQoJfQ==",
  sl.annotateFunction(function (_domain, _functionOrFunctionList) {
    /* Statements */
    let _functionList = _collect_2(
      _nest_1(_functionOrFunctionList),
      sl.annotateFunction(function (_aFunction_1) {
        sl.splArityCheck(
          _aFunction_1,
          1,
          "Function definition: _aFunction_1",
        ); /* Statements */
        return sl.annotateFunction(function (_t) {
          /* Statements */
          let _r = _aFunction_1(_t);
          return _fromPolarCoordinates_1([_r, _t]);
        }, ["t"]);
      }, ["aFunction/1"]),
    );
    return _functionPlot_2(_domain, _functionList);
  }, ["domain", "functionOrFunctionList"]),
]]);
_declareMethodList_3(["Interval"], "Plot", [[
  ["functionPlot"],
  ["domain", "divisions", "functionOrFunctionList"],
  "eyA6ZG9tYWluIDpkaXZpc2lvbnMgOmZ1bmN0aW9uT3JGdW5jdGlvbkxpc3QgfAoJCWRvbWFpbgoJCS5zdWJkaXZpZGUoZGl2aXNpb25zKQoJCS5mdW5jdGlvblBsb3QoZnVuY3Rpb25PckZ1bmN0aW9uTGlzdCkKCX0=",
  sl.annotateFunction(function (_domain, _divisions, _functionOrFunctionList) {
    /* Statements */
    return _functionPlot_2(
      _subdivide_2(_domain, _divisions),
      _functionOrFunctionList,
    );
  }, ["domain", "divisions", "functionOrFunctionList"]),
], [
  ["functionPlot"],
  ["self", "functionOrFunctionList"],
  "eyA6c2VsZiA6ZnVuY3Rpb25PckZ1bmN0aW9uTGlzdCB8CgkJc2VsZi5mdW5jdGlvblBsb3QoCgkJCTEwMEwsCgkJCWZ1bmN0aW9uT3JGdW5jdGlvbkxpc3QKCQkpCgl9",
  sl.annotateFunction(function (_self, _functionOrFunctionList) {
    /* Statements */
    return _functionPlot_3(_self, 100n, _functionOrFunctionList);
  }, ["self", "functionOrFunctionList"]),
], [
  ["logLinearPlot"],
  ["self", "functionOrFunctionList"],
  "eyA6c2VsZiA6ZnVuY3Rpb25PckZ1bmN0aW9uTGlzdCB8CgkJbGV0IGsgPSAxMDBMOwoJCWxldCBbYSwgYl0gPSBzZWxmLm1pbk1heC5sb2c7CgkJbGV0IGggPSAoYiAtIGEpIC8gKGsgLSAxLjApOwoJCWxldCB4ID0gMEwudG9Db2xsZWN0KGsgLSAxTCkgeyA6aSB8CgkJCShhICsgKGkgKiBoKSkuZXhwCgkJfTsKCQlmdW5jdGlvbk9yRnVuY3Rpb25MaXN0Lm5lc3QuY29sbGVjdCB7IDphRnVuY3Rpb24vMSB8CgkJCXguY29sbGVjdCB7IDplYWNoIHwKCQkJCWFGdW5jdGlvbihlYWNoKQoJCQl9CgkJfS5saW5lUGxvdAoJfQ==",
  sl.annotateFunction(function (_self, _functionOrFunctionList) {
    /* Statements */
    let _k = 100n;
    let __SplVar26 = _assertIsOfSize_2(_log_1(_minMax_1(_self)), 2n);
    let _a = _at_2(__SplVar26, 1n);
    let _b = _at_2(__SplVar26, 2n);
    let _h = _solidus_2(_hyphenMinus_2(_b, _a), _hyphenMinus_2(_k, 1.0));
    let _x = _toCollect_3(
      0n,
      _hyphenMinus_2(_k, 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _exp_1(_plusSign_2(_a, _asterisk_2(_i, _h)));
      }, ["i"]),
    );
    return _linePlot_1(
      _collect_2(
        _nest_1(_functionOrFunctionList),
        sl.annotateFunction(function (_aFunction_1) {
          sl.splArityCheck(
            _aFunction_1,
            1,
            "Function definition: _aFunction_1",
          ); /* Statements */
          return _collect_2(
            _x,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _aFunction_1(_each);
            }, ["each"]),
          );
        }, ["aFunction/1"]),
      ),
    );
  }, ["self", "functionOrFunctionList"]),
], [
  ["logPlot"],
  ["self", "divisions", "functionOrFunctionList"],
  "eyA6c2VsZiA6ZGl2aXNpb25zIDpmdW5jdGlvbk9yRnVuY3Rpb25MaXN0IHwKCQlzZWxmLmZ1bmN0aW9uUGxvdCgKCQkJZGl2aXNpb25zLAoJCQlmdW5jdGlvbk9yRnVuY3Rpb25MaXN0CgkJKS5sb2cKCX0=",
  sl.annotateFunction(function (_self, _divisions, _functionOrFunctionList) {
    /* Statements */
    return _log_1(_functionPlot_3(_self, _divisions, _functionOrFunctionList));
  }, ["self", "divisions", "functionOrFunctionList"]),
], [
  ["logPlot"],
  ["self", "functionOrFunctionList"],
  "eyA6c2VsZiA6ZnVuY3Rpb25PckZ1bmN0aW9uTGlzdCB8CgkJc2VsZi5sb2dQbG90KAoJCQkxMDBMLAoJCQlmdW5jdGlvbk9yRnVuY3Rpb25MaXN0CgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _functionOrFunctionList) {
    /* Statements */
    return _logPlot_3(_self, 100n, _functionOrFunctionList);
  }, ["self", "functionOrFunctionList"]),
], [
  ["parametricPlot"],
  ["self", "divisions", "xFunction/1", "yFunction/1"],
  "eyA6c2VsZiA6ZGl2aXNpb25zIDp4RnVuY3Rpb24vMSA6eUZ1bmN0aW9uLzEgfAoJCXNlbGYuc3ViZGl2aWRlKGRpdmlzaW9ucykucGFyYW1ldHJpY1Bsb3QoeEZ1bmN0aW9uLzEsIHlGdW5jdGlvbi8xKQoJfQ==",
  sl.annotateFunction(function (_self, _divisions, _xFunction_1, _yFunction_1) {
    sl.splArityCheck(
      _xFunction_1,
      1,
      "Function definition: _self, _divisions, _xFunction_1, _yFunction_1",
    );
    sl.splArityCheck(
      _yFunction_1,
      1,
      "Function definition: _self, _divisions, _xFunction_1, _yFunction_1",
    ); /* Statements */
    return _parametricPlot_3(
      _subdivide_2(_self, _divisions),
      _xFunction_1,
      _yFunction_1,
    );
  }, ["self", "divisions", "xFunction/1", "yFunction/1"]),
], [
  ["parametricPlot"],
  ["self", "xFunction/1", "yFunction/1"],
  "eyA6c2VsZiA6eEZ1bmN0aW9uLzEgOnlGdW5jdGlvbi8xIHwKCQlzZWxmLnBhcmFtZXRyaWNQbG90KDEwMEwsIHhGdW5jdGlvbi8xLCB5RnVuY3Rpb24vMSkKCX0=",
  sl.annotateFunction(function (_self, _xFunction_1, _yFunction_1) {
    sl.splArityCheck(
      _xFunction_1,
      1,
      "Function definition: _self, _xFunction_1, _yFunction_1",
    );
    sl.splArityCheck(
      _yFunction_1,
      1,
      "Function definition: _self, _xFunction_1, _yFunction_1",
    ); /* Statements */
    return _parametricPlot_4(_self, 100n, _xFunction_1, _yFunction_1);
  }, ["self", "xFunction/1", "yFunction/1"]),
], [
  ["polarPlot"],
  ["domain", "divisions", "functionOrFunctionList"],
  "eyA6ZG9tYWluIDpkaXZpc2lvbnMgOmZ1bmN0aW9uT3JGdW5jdGlvbkxpc3QgfAoJCWRvbWFpbgoJCS5zdWJkaXZpZGUoZGl2aXNpb25zKQoJCS5wb2xhclBsb3QoZnVuY3Rpb25PckZ1bmN0aW9uTGlzdCkKCX0=",
  sl.annotateFunction(function (_domain, _divisions, _functionOrFunctionList) {
    /* Statements */
    return _polarPlot_2(
      _subdivide_2(_domain, _divisions),
      _functionOrFunctionList,
    );
  }, ["domain", "divisions", "functionOrFunctionList"]),
], [
  ["polarPlot"],
  ["self", "functionOrFunctionList"],
  "eyA6c2VsZiA6ZnVuY3Rpb25PckZ1bmN0aW9uTGlzdCB8CgkJc2VsZi5wb2xhclBsb3QoCgkJCTEwMEwsCgkJCWZ1bmN0aW9uT3JGdW5jdGlvbkxpc3QKCQkpCgl9",
  sl.annotateFunction(function (_self, _functionOrFunctionList) {
    /* Statements */
    return _polarPlot_3(_self, 100n, _functionOrFunctionList);
  }, ["self", "functionOrFunctionList"]),
], [
  ["surfacePlot"],
  ["self", "k", "aFunction/2"],
  "eyA6c2VsZiA6ayA6YUZ1bmN0aW9uLzIgfAoJCWxldCBpID0gc2VsZi5taW47CgkJbGV0IGogPSBzZWxmLm1heDsKCQlbaSBqOyBpIGpdLnN1cmZhY2VQbG90KFtrIGtdLCBhRnVuY3Rpb24vMikKCX0=",
  sl.annotateFunction(function (_self, _k, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _k, _aFunction_2",
    ); /* Statements */
    let _i = _min_1(_self);
    let _j = _max_1(_self);
    return _surfacePlot_3([[_i, _j], [_i, _j]], [_k, _k], _aFunction_2);
  }, ["self", "k", "aFunction/2"]),
], [
  ["surfacePlot"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYuc3VyZmFjZVBsb3QoMTVMLCBhRnVuY3Rpb24vMikKCX0=",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    return _surfacePlot_3(_self, 15n, _aFunction_2);
  }, ["self", "aFunction/2"]),
]]);
_declareMethodList_3(["Float"], "Plot", [[
  ["matlabPeaksFunction"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJKDMuMCAqICgxLjAgLSB4KS5zcXVhcmUgKiAoMC4wIC0geC5zcXVhcmUgLSAoeSArIDEuMCkuc3F1YXJlKS5leHApCgkJLQoJCSgxMC4wICogKCh4IC8gNS4wKSAtIHguY3ViZS0gKHkgXiA1LjApKSAqICgwLjAgLSB4LnNxdWFyZSAtIHkuc3F1YXJlKS5leHApCgkJLQoJCSgoMS4wIC8gMy4wKSAqICgwLjAgLSAoeCArIDEuMCkuc3F1YXJlIC0geS5zcXVhcmUpLmV4cCkKCX0=",
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    return _hyphenMinus_2(
      _hyphenMinus_2(
        _asterisk_2(
          _asterisk_2(3.0, _square_1(_hyphenMinus_2(1.0, _x))),
          _exp_1(
            _hyphenMinus_2(
              _hyphenMinus_2(0.0, _square_1(_x)),
              _square_1(_plusSign_2(_y, 1.0)),
            ),
          ),
        ),
        _asterisk_2(
          _asterisk_2(
            10.0,
            _hyphenMinus_2(
              _hyphenMinus_2(_solidus_2(_x, 5.0), _cube_1(_x)),
              _circumflexAccent_2(_y, 5.0),
            ),
          ),
          _exp_1(
            _hyphenMinus_2(_hyphenMinus_2(0.0, _square_1(_x)), _square_1(_y)),
          ),
        ),
      ),
      _asterisk_2(
        _solidus_2(1.0, 3.0),
        _exp_1(
          _hyphenMinus_2(
            _hyphenMinus_2(0.0, _square_1(_plusSign_2(_x, 1.0))),
            _square_1(_y),
          ),
        ),
      ),
    );
  }, ["x", "y"]),
]]);
_declareMethodList_3(["Function"], "Plot", [[
  ["carpetPlot"],
  ["f/2", "v", "n"],
  "eyA6Zi8yIDp2IDpuIHwKCQlsZXQgW2EsIGJdID0gdjsKCQlsZXQgW2ksIGpdID0gbjsKCQlsZXQgYVIgPSBhLnJlc2FtcGxlKGkpOwoJCWxldCBiUiA9IGIucmVzYW1wbGUoaik7CgkJWwoJCQlhLmNvbGxlY3QgeyA6cCB8CgkJCQliUi5jb2xsZWN0IHsgOnEgfAoJCQkJCWYocCwgcSkKCQkJCX0KCQkJfSwKCQkJYi5jb2xsZWN0IHsgOnEgfAoJCQkJYVIuY29sbGVjdCB7IDpwIHwKCQkJCQlmKHAsIHEpCgkJCQl9CgkJCX0KCQldLmNhdGVuYXRlLmxpbmVQbG90Cgl9",
  sl.annotateFunction(function (_f_2, _v, _n) {
    sl.splArityCheck(
      _f_2,
      2,
      "Function definition: _f_2, _v, _n",
    ); /* Statements */
    let __SplVar27 = _assertIsOfSize_2(_v, 2n);
    let _a = _at_2(__SplVar27, 1n);
    let _b = _at_2(__SplVar27, 2n);
    let __SplVar28 = _assertIsOfSize_2(_n, 2n);
    let _i = _at_2(__SplVar28, 1n);
    let _j = _at_2(__SplVar28, 2n);
    let _aR = _resample_2(_a, _i);
    let _bR = _resample_2(_b, _j);
    return _linePlot_1(
      _catenate_1([
        _collect_2(
          _a,
          sl.annotateFunction(function (_p) {
            /* Statements */
            return _collect_2(
              _bR,
              sl.annotateFunction(function (_q) {
                /* Statements */
                return _f_2(_p, _q);
              }, ["q"]),
            );
          }, ["p"]),
        ),
        _collect_2(
          _b,
          sl.annotateFunction(function (_q) {
            /* Statements */
            return _collect_2(
              _aR,
              sl.annotateFunction(function (_p) {
                /* Statements */
                return _f_2(_p, _q);
              }, ["p"]),
            );
          }, ["q"]),
        ),
      ]),
    );
  }, ["f/2", "v", "n"]),
], [
  ["cobwebPlot"],
  ["f/1", "a0", "n"],
  "eyA6Zi8xIDphMCA6biB8CgkJbGV0IGExID0gZihhMCk7CgkJbGV0IHIgPSBbXTsKCQluLnRpbWVzUmVwZWF0IHsKCQkJbGV0IGEyID0gZihhMSk7CgkJCXIuYWRkQWxsIShbYTAgYTE7IGExIGExOyBhMSBhMl0pOwoJCQlhMCA6PSBhMTsKCQkJYTEgOj0gYTIKCQl9OwoJCXIubGluZVBsb3QKCX0=",
  sl.annotateFunction(function (_f_1, _a0, _n) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _f_1, _a0, _n",
    ); /* Statements */
    let _a1 = _f_1(_a0);
    let _r = [];
    _timesRepeat_2(
      _n,
      sl.annotateFunction(function () {
        /* Statements */
        let _a2 = _f_1(_a1);
        _addAllInPlace_2(_r, [[_a0, _a1], [_a1, _a1], [_a1, _a2]]);
        _a0 = _a1;
        return _a1 = _a2;
      }, []),
    );
    return _linePlot_1(_r);
  }, ["f/1", "a0", "n"]),
], [
  ["conformalPlot"],
  ["f/1", "v", "m", "n"],
  "eyA6Zi8xIDp2IDptIDpuIHwKCQlsZXQgW3AsIHFdID0gdjsKCQlsZXQgW2ksIGpdID0gbTsKCQl7IDphIDpiIHwKCQkJbGV0IHggPSBDb21wbGV4KGEsIGIpOwoJCQlmKHgpLnJlYWxJbWFnaW5hcnkKCQl9LmNhcnBldFBsb3QoCgkJCVsKCQkJCShwLnJlYWwgLS0gcS5yZWFsKS5kaXNjcmV0aXplKGkpLkxpc3QsCgkJCQkocC5pbWFnaW5hcnkgLS0gcS5pbWFnaW5hcnkpLmRpc2NyZXRpemUoaikuTGlzdAoJCQldLAoJCQluCgkJKQoJfQ==",
  sl.annotateFunction(function (_f_1, _v, _m, _n) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _f_1, _v, _m, _n",
    ); /* Statements */
    let __SplVar29 = _assertIsOfSize_2(_v, 2n);
    let _p = _at_2(__SplVar29, 1n);
    let _q = _at_2(__SplVar29, 2n);
    let __SplVar30 = _assertIsOfSize_2(_m, 2n);
    let _i = _at_2(__SplVar30, 1n);
    let _j = _at_2(__SplVar30, 2n);
    return _carpetPlot_3(
      sl.annotateFunction(function (_a, _b) {
        /* Statements */
        let _x = _Complex_2(_a, _b);
        return _realImaginary_1(_f_1(_x));
      }, ["a", "b"]),
      [
        _List_1(
          _discretize_2(
            _hyphenMinusHyphenMinus_2(_real_1(_p), _real_1(_q)),
            _i,
          ),
        ),
        _List_1(
          _discretize_2(
            _hyphenMinusHyphenMinus_2(_imaginary_1(_p), _imaginary_1(_q)),
            _j,
          ),
        ),
      ],
      _n,
    );
  }, ["f/1", "v", "m", "n"]),
], [
  ["contourPlot"],
  ["self/2", "xList", "yList", "zList"],
  "eyA6c2VsZi8yIDp4TGlzdCA6eUxpc3QgOnpMaXN0IHwKCQlsZXQgZCA9IHNlbGYvMi50YWJsZSh4TGlzdCwgeUxpc3QpOwoJCWxldCBsID0gTGlzdCh6TGlzdC5zaXplLCBbXSk7CgkJLyogbGV0IGYgPSB7IDpwIDpxIHwgcC5ldWNsaWRlYW5EaXN0YW5jZShxKS5hYnMgPCAwLjAxIH07ICovCgkJYm91cmtlQ29udG91ckFsZ29yaXRobSgKCQkJZCwKCQkJeExpc3QsIHlMaXN0LAoJCQl6TGlzdAoJCSkgeyA6eDEgOnkxIDp4MiA6eTIgOnogOmsgfAoJCQlsW2tdLmFkZCEoW1t4MSwgeTFdLCBbeDIsIHkyXV0pCgkJfTsKCQlsLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCWVhY2guY29ubmVjdExpbmVTZWdtZW50cyh+KS5jb2xsZWN0KExpbmUvMSkKCQl9LkxpbmVEcmF3aW5nCgl9",
  sl.annotateFunction(function (_self_2, _xList, _yList, _zList) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2, _xList, _yList, _zList",
    ); /* Statements */
    let _d = _table_3(_self_2, _xList, _yList);
    let _l = _List_2(_size_1(_zList), []);
    _bourkeContourAlgorithm_5(
      _d,
      _xList,
      _yList,
      _zList,
      sl.annotateFunction(function (_x1, _y1, _x2, _y2, _z, _k) {
        /* Statements */
        return _addInPlace_2(_at_2(_l, _k), [[_x1, _y1], [_x2, _y2]]);
      }, ["x1", "y1", "x2", "y2", "z", "k"]),
    );
    return _LineDrawing_1(_collect_2(
      _l,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _collect_2(_connectLineSegments_2(_each, _tilde_2), _Line_1);
      }, ["each"]),
    ));
  }, ["self/2", "xList", "yList", "zList"]),
], [
  ["densityPlot"],
  ["self/2", "xInterval", "yInterval"],
  "eyA6c2VsZi8yIDp4SW50ZXJ2YWwgOnlJbnRlcnZhbCB8CgkJbGV0IGsgPSAxMDBMOwoJCXNlbGYvMi50YWJsZSgKCQkJeEludGVydmFsLmRpc2NyZXRpemUoayksCgkJCXlJbnRlcnZhbC5kaXNjcmV0aXplKGspCgkJKS5yZWxpZWZQbG90KAoJCQkoCgkJCQlkYXRhUmV2ZXJzZWQ6IHRydWUKCQkJKQoJCSkKCX0=",
  sl.annotateFunction(function (_self_2, _xInterval, _yInterval) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2, _xInterval, _yInterval",
    ); /* Statements */
    let _k = 100n;
    return _reliefPlot_2(
      _table_3(
        _self_2,
        _discretize_2(_xInterval, _k),
        _discretize_2(_yInterval, _k),
      ),
      _Record_1([["dataReversed", true]]),
    );
  }, ["self/2", "xInterval", "yInterval"]),
], [
  ["vectorPlot"],
  ["self", "xInterval", "yInterval"],
  "eyA6c2VsZiA6eEludGVydmFsIDp5SW50ZXJ2YWwgfAoJCWxldCBbeDEsIHgyXSA9IHhJbnRlcnZhbC5taW5NYXg7CgkJbGV0IFt5MSwgeTJdID0geUludGVydmFsLm1pbk1heDsKCQlsZXQgbiA9IDE2TDsKCQlsZXQgeFN0ZXAgPSAoeDIgLSB4MSkgLyBuOwoJCWxldCB5U3RlcCA9ICh5MiAtIHkxKSAvIG47CgkJbGV0IG1pblN0ZXAgPSB4U3RlcC5taW4oeVN0ZXApOwoJCWxldCBjb29yZGluYXRlTGlzdCA9IHsgOmkgOmogfAoJCQlsZXQgeCA9ICh4MSArIChpICogeFN0ZXApKSArICgoaiAlIDIuMCkgKiAoeFN0ZXAgLyAyLjApKTsKCQkJbGV0IHkgPSB5MSArIChqICogeVN0ZXApOwoJCQlbeCwgeV0KCQl9LnRhYmxlKFswTCAuLiBuIC0gMUxdLCBbMEwgLi4gbiAtIDFMXSkuZmxhdHRlbigxKTsKCQljb29yZGluYXRlTGlzdC52ZWN0b3JQbG90KHNlbGYsIG1pblN0ZXAgKiAwLjM1KQoJfQ==",
  sl.annotateFunction(function (_self, _xInterval, _yInterval) {
    /* Statements */
    let __SplVar31 = _assertIsOfSize_2(_minMax_1(_xInterval), 2n);
    let _x1 = _at_2(__SplVar31, 1n);
    let _x2 = _at_2(__SplVar31, 2n);
    let __SplVar32 = _assertIsOfSize_2(_minMax_1(_yInterval), 2n);
    let _y1 = _at_2(__SplVar32, 1n);
    let _y2 = _at_2(__SplVar32, 2n);
    let _n = 16n;
    let _xStep = _solidus_2(_hyphenMinus_2(_x2, _x1), _n);
    let _yStep = _solidus_2(_hyphenMinus_2(_y2, _y1), _n);
    let _minStep = _min_2(_xStep, _yStep);
    let _coordinateList = _flatten_2(
      _table_3(
        sl.annotateFunction(function (_i, _j) {
          /* Statements */
          let _x = _plusSign_2(
            _plusSign_2(_x1, _asterisk_2(_i, _xStep)),
            _asterisk_2(_percentSign_2(_j, 2.0), _solidus_2(_xStep, 2.0)),
          );
          let _y = _plusSign_2(_y1, _asterisk_2(_j, _yStep));
          return [_x, _y];
        }, ["i", "j"]),
        _listRange_2(0n, _hyphenMinus_2(_n, 1n)),
        _listRange_2(0n, _hyphenMinus_2(_n, 1n)),
      ),
      1n,
    );
    return _vectorPlot_3(_coordinateList, _self, _asterisk_2(_minStep, 0.35));
  }, ["self", "xInterval", "yInterval"]),
], [
  ["vectorPlot"],
  ["self", "coordinateList"],
  "eyA6c2VsZiA6Y29vcmRpbmF0ZUxpc3QgfAoJCWNvb3JkaW5hdGVMaXN0LnZlY3RvclBsb3QoCgkJCXNlbGYsCgkJCWNvb3JkaW5hdGVMaXN0Lm1pbk1heC5yYW5nZS5tYXggKiAoMS4wIC8gMTYuMCAqIDAuMzUpCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _coordinateList) {
    /* Statements */
    return _vectorPlot_3(
      _coordinateList,
      _self,
      _asterisk_2(
        _max_1(_range_1(_minMax_1(_coordinateList))),
        _asterisk_2(_solidus_2(1.0, 16.0), 0.35),
      ),
    );
  }, ["self", "coordinateList"]),
]]);
_declareMethodList_3(["List"], "Plot", [[
  ["vectorPlot"],
  ["self", "aFunction/2", "scalar"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgOnNjYWxhciB8CgkJc2VsZi5jb2xsZWN0IHsgOnh5IHwKCQkJbGV0IFt4LCB5XSA9IHh5OwoJCQlsZXQgdXYgPSBhRnVuY3Rpb24oeCwgeSkubm9ybWFsaXplICogc2NhbGFyOwoJCQlbCgkJCQlQb2ludCh4eSArIHV2KSwKCQkJCUxpbmUoW3h5IC0gdXYsIHh5ICsgdXZdKQoJCQldCgkJfS5MaW5lRHJhd2luZwoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_2, _scalar) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2, _scalar",
    ); /* Statements */
    return _LineDrawing_1(_collect_2(
      _self,
      sl.annotateFunction(function (_xy) {
        /* Statements */
        let __SplVar33 = _assertIsOfSize_2(_xy, 2n);
        let _x = _at_2(__SplVar33, 1n);
        let _y = _at_2(__SplVar33, 2n);
        let _uv = _asterisk_2(_normalize_1(_aFunction_2(_x, _y)), _scalar);
        return [
          _Point_1(_plusSign_2(_xy, _uv)),
          _Line_1([_hyphenMinus_2(_xy, _uv), _plusSign_2(_xy, _uv)]),
        ];
      }, ["xy"]),
    ));
  }, ["self", "aFunction/2", "scalar"]),
]]);
_declareMethodList_3(["Association"], "Plot", [[
  ["discretePlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLmtleSwKCQkJc2VsZi52YWx1ZQoJCV0udHJhbnNwb3NlLmRpc2NyZXRlUGxvdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _discretePlot_1(_transpose_1([_key_1(_self), _value_1(_self)]));
  }, ["self"]),
], [
  ["linePlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLmtleSwKCQkJc2VsZi52YWx1ZQoJCV0udHJhbnNwb3NlLmxpbmVQbG90Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _linePlot_1(_transpose_1([_key_1(_self), _value_1(_self)]));
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Plot", [[
  ["pathPlot"],
  ["self", "timesList"],
  "eyA6c2VsZiA6dGltZXNMaXN0IHwKCQlsZXQgW24sIG1dID0gc2VsZi5zaGFwZTsKCQkobSA9IDJMKS5pZiB7CgkJCWxldCBoZWlnaHQgPSAxMDAuMDsKCQkJbGV0IGJvdW5kaW5nQ29vcmRpbmF0ZXMgPSBzZWxmLmNvb3JkaW5hdGVCb3VuZGluZ0JveDsKCQkJbGV0IGRpc3RhbmNlTGlzdCA9IHNlbGYuZGlmZmVyZW5jZXNCeShldWNsaWRlYW5EaXN0YW5jZS8yKS5wcmVmaXhTdW07CgkJCWxldCBrZXlQb2ludHMgPSBbMF0gKysgKGRpc3RhbmNlTGlzdCAvIGRpc3RhbmNlTGlzdC5sYXN0KTsKCQkJbGV0IGR1cmF0aW9uID0gdGltZXNMaXN0Lmxhc3Q7CgkJCWxldCBrZXlUaW1lcyA9IHRpbWVzTGlzdCAvIGR1cmF0aW9uOwoJCQlsZXQga2V5UHJlY2lzaW9uID0gNEw7CgkJCXsgdGltZXNMaXN0LnNpemUgPSBuIH0uYXNzZXJ0OwoJCQl7IDpvcHRpb25zIHwKCQkJCVsKCQkJCQknPHBhdGggaWQ9IlAxIiBmaWxsPSJub25lIiBzdHJva2U9ImJsYWNrIiBzdHJva2Utb3BhY2l0eT0iMC4xNzUiIGQ9Ik0lIEwlIiAvPicuZm9ybWF0KAoJCQkJCQlbCgkJCQkJCQlbc2VsZi5maXJzdF0uYXNTdmdQb2ludExpc3Qob3B0aW9ucyksCgkJCQkJCQlzZWxmLmFsbEJ1dEZpcnN0LmFzU3ZnUG9pbnRMaXN0KG9wdGlvbnMpCgkJCQkJCV0KCQkJCQkpLAoJCQkJCSc8Y2lyY2xlIHI9IiUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iYmxhY2siPicuZm9ybWF0KAoJCQkJCQlbCgkJCQkJCQkoMS4wIC8gb3B0aW9uc1snc2NhbGVGYWN0b3InXSkKCQkJCQkJCS5kZWNpbWFsU3RyaW5nVG9TY2FsZShvcHRpb25zWydwcmVjaXNpb24nXSkKCQkJCQkJXQoJCQkJCSksCgkJCQkJJyAgPGFuaW1hdGVNb3Rpb24gZHVyPSIlcyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJsaW5lYXIiIGtleVRpbWVzPSIlIiBrZXlQb2ludHM9IiUiPicuZm9ybWF0KAoJCQkJCQlbCgkJCQkJCQlkdXJhdGlvbi5kZWNpbWFsU3RyaW5nVG9TY2FsZShrZXlQcmVjaXNpb24pLAoJCQkJCQkJa2V5VGltZXMuY29sbGVjdCB7IDp4IHwgeC5kZWNpbWFsU3RyaW5nVG9TY2FsZShrZXlQcmVjaXNpb24pIH0uc3RyaW5nSm9pbignOycpLAoJCQkJCQkJa2V5UG9pbnRzLmNvbGxlY3QgeyA6eCB8IHguZGVjaW1hbFN0cmluZ1RvU2NhbGUoa2V5UHJlY2lzaW9uKSB9LnN0cmluZ0pvaW4oJzsnKQoJCQkJCQldCgkJCQkJKSwKCQkJCQknICAgIDxtcGF0aCBocmVmPSIjUDEiIC8+JywKCQkJCQknICA8L2FuaW1hdGVNb3Rpb24+JywKCQkJCQknPC9jaXJjbGU+JwoJCQkJXQoJCQl9LnNjYWxlZFN2Z0ZyYWdtZW50cyhoZWlnaHQsIGJvdW5kaW5nQ29vcmRpbmF0ZXMpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ3BhdGhQbG90JykKCQl9Cgl9",
  sl.annotateFunction(function (_self, _timesList) {
    /* Statements */
    let __SplVar34 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _n = _at_2(__SplVar34, 1n);
    let _m = _at_2(__SplVar34, 2n);
    return _if_3(
      _equalsSign_2(_m, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        let _height = 100.0;
        let _boundingCoordinates = _coordinateBoundingBox_1(_self);
        let _distanceList = _prefixSum_1(
          _differencesBy_2(_self, _euclideanDistance_2),
        );
        let _keyPoints = _plusSignPlusSign_2(
          [0n],
          _solidus_2(_distanceList, _last_1(_distanceList)),
        );
        let _duration = _last_1(_timesList);
        let _keyTimes = _solidus_2(_timesList, _duration);
        let _keyPrecision = 4n;
        _assert_1(sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_size_1(_timesList), _n);
        }, []));
        return _scaledSvgFragments_3(
          sl.annotateFunction(function (_options) {
            /* Statements */
            return [
              _format_2(
                '<path id="P1" fill="none" stroke="black" stroke-opacity="0.175" d="M% L%" />',
                [
                  _asSvgPointList_2([_first_1(_self)], _options),
                  _asSvgPointList_2(_allButFirst_1(_self), _options),
                ],
              ),
              _format_2('<circle r="%" fill="none" stroke="black">', [
                _decimalStringToScale_2(
                  _solidus_2(1.0, _at_2(_options, "scaleFactor")),
                  _at_2(_options, "precision"),
                ),
              ]),
              _format_2(
                '  <animateMotion dur="%s" repeatCount="indefinite" calcMode="linear" keyTimes="%" keyPoints="%">',
                [
                  _decimalStringToScale_2(_duration, _keyPrecision),
                  _stringJoin_2(
                    _collect_2(
                      _keyTimes,
                      sl.annotateFunction(function (_x) {
                        /* Statements */
                        return _decimalStringToScale_2(_x, _keyPrecision);
                      }, ["x"]),
                    ),
                    ";",
                  ),
                  _stringJoin_2(
                    _collect_2(
                      _keyPoints,
                      sl.annotateFunction(function (_x) {
                        /* Statements */
                        return _decimalStringToScale_2(_x, _keyPrecision);
                      }, ["x"]),
                    ),
                    ";",
                  ),
                ],
              ),
              '    <mpath href="#P1" />',
              "  </animateMotion>",
              "</circle>",
            ];
          }, ["options"]),
          _height,
          _boundingCoordinates,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "pathPlot");
      }, []),
    );
  }, ["self", "timesList"]),
], [
  ["pathPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJbGV0IGtleVRpbWVzID0gWzBMIC4uIG4gLSAxTF07CgkJc2VsZi5wYXRoUGxvdChrZXlUaW1lcykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _size_1(_self);
    let _keyTimes = _listRange_2(0n, _hyphenMinus_2(_n, 1n));
    return _pathPlot_2(_self, _keyTimes);
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Plot", [[
  ["sphericalPlot"],
  ["self", "divisions", "aFunction/2"],
  "eyA6c2VsZiA6ZGl2aXNpb25zIDphRnVuY3Rpb24vMiB8CgkJc2VsZi5zdXJmYWNlUGxvdChkaXZpc2lvbnMpIHsgOnBoaSA6dGhldGEgfAoJCQlsZXQgciA9IGFGdW5jdGlvbih0aGV0YSwgcGhpKTsKCQkJW3IgdGhldGEgcGhpXS5mcm9tU3BoZXJpY2FsQ29vcmRpbmF0ZXMKCQl9Cgl9",
  sl.annotateFunction(function (_self, _divisions, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _divisions, _aFunction_2",
    ); /* Statements */
    return _surfacePlot_3(
      _self,
      _divisions,
      sl.annotateFunction(function (_phi, _theta) {
        /* Statements */
        let _r = _aFunction_2(_theta, _phi);
        return _fromSphericalCoordinates_1([_r, _theta, _phi]);
      }, ["phi", "theta"]),
    );
  }, ["self", "divisions", "aFunction/2"]),
], [
  ["sphericalPlot"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYuc3BoZXJpY2FsUGxvdChbMTVMIDE1TF0sIGFGdW5jdGlvbi8yKQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    return _sphericalPlot_3(_self, [15n, 15n], _aFunction_2);
  }, ["self", "aFunction/2"]),
]]);
_declareMethodList_3(["List"], "Plot", [[
  ["revolutionPlot"],
  ["self", "divisions", "aFunction"],
  "eyA6c2VsZiA6ZGl2aXNpb25zIDphRnVuY3Rpb24gfAoJCXNlbGYuc3VyZmFjZVBsb3QoCgkJCWRpdmlzaW9ucywKCQkJYUZ1bmN0aW9uLmFyZ3VtZW50Q291bnQuY2FzZU9mKAoJCQkJWwoJCQkJCTFMIC0+IHsKCQkJCQkJbGV0IGYvMSA9IGFGdW5jdGlvbjsKCQkJCQkJeyA6dCA6dGhldGEgfAoJCQkJCQkJbGV0IFt4LCB6XSA9IGYodCk7CgkJCQkJCQlbeCAqIHRoZXRhLnNpbiwgeCAqIHRoZXRhLmNvcywgel0KCQkJCQkJfQoJCQkJCX0sCgkJCQkJMkwgLT4gewoJCQkJCQlsZXQgZi8yID0gYUZ1bmN0aW9uOwoJCQkJCQl7IDpyaG8gOnRoZXRhIHwKCQkJCQkJCWxldCB6ID0gZihyaG8sIHRoZXRhKTsKCQkJCQkJCVtyaG8sIHRoZXRhLCB6XS5mcm9tQ3lsaW5kcmljYWxDb29yZGluYXRlcwoJCQkJCQl9CgkJCQkJfQoJCQkJXQoJCQkpCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _divisions, _aFunction) {
    /* Statements */
    return _surfacePlot_3(
      _self,
      _divisions,
      _caseOf_2(_argumentCount_1(_aFunction), [
        _hyphenMinusGreaterThanSign_2(
          1n,
          sl.annotateFunction(function () {
            /* Statements */
            let _f_1 = _aFunction;
            sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
            return sl.annotateFunction(function (_t, _theta) {
              /* Statements */
              let __SplVar35 = _assertIsOfSize_2(_f_1(_t), 2n);
              let _x = _at_2(__SplVar35, 1n);
              let _z = _at_2(__SplVar35, 2n);
              return [
                _asterisk_2(_x, _sin_1(_theta)),
                _asterisk_2(_x, _cos_1(_theta)),
                _z,
              ];
            }, ["t", "theta"]);
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          2n,
          sl.annotateFunction(function () {
            /* Statements */
            let _f_2 = _aFunction;
            sl.splArityCheck(_f_2, 2, "Initializer: _f_2");
            return sl.annotateFunction(function (_rho, _theta) {
              /* Statements */
              let _z = _f_2(_rho, _theta);
              return _fromCylindricalCoordinates_1([_rho, _theta, _z]);
            }, ["rho", "theta"]);
          }, []),
        ),
      ]),
    );
  }, ["self", "divisions", "aFunction"]),
], [
  ["revolutionPlot"],
  ["self", "aFunction"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uIHwKCQlzZWxmLnJldm9sdXRpb25QbG90KFsxNUwsIDE1TF0sIGFGdW5jdGlvbikKCX0=",
  sl.annotateFunction(function (_self, _aFunction) {
    /* Statements */
    return _revolutionPlot_3(_self, [15n, 15n], _aFunction);
  }, ["self", "aFunction"]),
]]);
_declareMethodList_3(["Interval"], "Plot", [[
  ["revolutionPlot"],
  ["self", "divisions", "aFunction"],
  "eyA6c2VsZiA6ZGl2aXNpb25zIDphRnVuY3Rpb24gfAoJCVtzZWxmLCAwLjAgLS0gMi4wLnBpXS5yZXZvbHV0aW9uUGxvdChkaXZpc2lvbnMsIGFGdW5jdGlvbikKCX0=",
  sl.annotateFunction(function (_self, _divisions, _aFunction) {
    /* Statements */
    return _revolutionPlot_3(
      [_self, _hyphenMinusHyphenMinus_2(0.0, _pi_1(2.0))],
      _divisions,
      _aFunction,
    );
  }, ["self", "divisions", "aFunction"]),
], [
  ["revolutionPlot"],
  ["self", "aFunction"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uIHwKCQlzZWxmLnJldm9sdXRpb25QbG90KFsxNUwsIDE1TF0sIGFGdW5jdGlvbikKCX0=",
  sl.annotateFunction(function (_self, _aFunction) {
    /* Statements */
    return _revolutionPlot_3(_self, [15n, 15n], _aFunction);
  }, ["self", "aFunction"]),
]]);
_declareMethodList_3(["List"], "Plot", [[
  ["colourCalculatorPlot"],
  ["self", "colourList"],
  "eyA6c2VsZiA6Y29sb3VyTGlzdCB8CgkJc2VsZi5kZWVwQ29sbGVjdCB7IDplYWNoIHwKCQkJY29sb3VyTGlzdFtlYWNoICsgMUxdCgkJfS5Db2xvdXJHcmlkCgoJfQ==",
  sl.annotateFunction(function (_self, _colourList) {
    /* Statements */
    return _ColourGrid_1(
      _deepCollect_2(
        _self,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _at_2(_colourList, _plusSign_2(_each, 1n));
        }, ["each"]),
      ),
    );
  }, ["self", "colourList"]),
]]);
_declareMethodList_3(["Decimal"], "Plot", [[
  ["colourCalculatorPlot"],
  ["self", "shape", "colourList"],
  "eyA6c2VsZiA6c2hhcGUgOmNvbG91ckxpc3QgfAoJCXNlbGYKCQkuaW50ZWdlckRpZ2l0cwoJCS5yZXNoYXBlKHNoYXBlKQoJCS5jb2xvdXJDYWxjdWxhdG9yUGxvdChjb2xvdXJMaXN0KQoJfQ==",
  sl.annotateFunction(function (_self, _shape, _colourList) {
    /* Statements */
    return _colourCalculatorPlot_2(
      _reshape_2(_integerDigits_1(_self), _shape),
      _colourList,
    );
  }, ["self", "shape", "colourList"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Plot", [[
  ["residueDesignPlot"],
  ["m", "n"],
  "eyA6bSA6biB8CgkJbGV0IHAgPSBtLmNpcmNsZVBvaW50cyhbMC4wIDAuMF0sIDEuMCwgMC41LnBpKTsKCQlsZXQgaSA9IFswTCAuLiBtIC0gMUxdOwoJCWxldCBqID0gKGkgKiBuKSAlIG07CgkJbGV0IGwgPSBbXTsKCQkxTC50b0RvKG0pIHsgOmsgfAoJCQlsZXQgYSA9IGlba107CgkJCWxldCBiID0galtrXTsKCQkJKGEgPSBiKS5pZkZhbHNlIHsKCQkJCWwuYWRkIShMaW5lKFtwW2EgKyAxTF0sIHBbYiArIDFMXV0pKQoJCQl9CgkJfTsKCQlbCgkJCUNpcmNsZShbMC4wIDAuMF0sIDEuMCksCgkJCVBvaW50Q2xvdWQocCksCgkJCWwKCQldLkxpbmVEcmF3aW5nCgl9",
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    let _p = _circlePoints_4(_m, [0.0, 0.0], 1.0, _pi_1(0.5));
    let _i = _listRange_2(0n, _hyphenMinus_2(_m, 1n));
    let _j = _percentSign_2(_asterisk_2(_i, _n), _m);
    let _l = [];
    _toDo_3(
      1n,
      _m,
      sl.annotateFunction(function (_k) {
        /* Statements */
        let _a = _at_2(_i, _k);
        let _b = _at_2(_j, _k);
        return _ifFalse_2(
          _equalsSign_2(_a, _b),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(
              _l,
              _Line_1([
                _at_2(_p, _plusSign_2(_a, 1n)),
                _at_2(_p, _plusSign_2(_b, 1n)),
              ]),
            );
          }, []),
        );
      }, ["k"]),
    );
    return _LineDrawing_1([_Circle_2([0.0, 0.0], 1.0), _PointCloud_1(_p), _l]);
  }, ["m", "n"]),
]]);
_declareMethodList_3(["List"], "Plot", [[
  ["residueSetPlot"],
  ["self", "modulus"],
  "eyA6c2VsZiA6bW9kdWx1cyB8CgkJbGV0IGkgPSAoKG1vZHVsdXMgLSBzZWxmKSAlIG1vZHVsdXMpLm51Yi5zb3J0OwoJCWxldCBwID0gbW9kdWx1cy5jaXJjbGVQb2ludHMoWzAuMCAwLjBdLCAxLjAsIDAuNS5waSk7CgkJWwoJCQlDaXJjbGUoWzAuMCAwLjBdLCAxLjApLAoJCQlQb2ludENsb3VkKHApLAoJCQlQb2x5Z29uKHAuYXRBbGwoaSArIDFMKSkKCQldLkxpbmVEcmF3aW5nCgl9",
  sl.annotateFunction(function (_self, _modulus) {
    /* Statements */
    let _i = _sort_1(
      _nub_1(_percentSign_2(_hyphenMinus_2(_modulus, _self), _modulus)),
    );
    let _p = _circlePoints_4(_modulus, [0.0, 0.0], 1.0, _pi_1(0.5));
    return _LineDrawing_1([
      _Circle_2([0.0, 0.0], 1.0),
      _PointCloud_1(_p),
      _Polygon_1(_atAll_2(_p, _plusSign_2(_i, 1n))),
    ]);
  }, ["self", "modulus"]),
]]);
_declareMethodList_3(["List"], "Plot", [[
  ["necklacePlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGNpcmNsZVIgPSAxNi4wOwoJCWxldCBkb3RSID0gMS4wOwoJCWxldCBuID0gc2VsZi5zaXplOwoJCWxldCBjID0gKDEuMCAtIHNlbGYubm9ybWFsaXplUmFuZ2UoWzAuMCwgMS4wXSkpLmNvbGxlY3QoZ3JleUxldmVsT3JUcmFuc3BhcmVudC8xKTsKCQlsZXQgcCA9IG4uY2lyY2xlUG9pbnRzKFswLjAsIDAuMF0sIGNpcmNsZVIsIDAuNS5waSkucmV2ZXJzZS5yb3RhdGVSaWdodDsKCQlsZXQgZSA9IDFMLnRvQ29sbGVjdChuKSB7IDplYWNoIHwKCQkJQW5ub3RhdGVkR2VvbWV0cnkoCgkJCQlDaXJjbGUocFtlYWNoXSwgZG90UiksCgkJCQkoZmlsbENvbG91cjogY1tlYWNoXSkKCQkJKQoJCX07CgkJWwoJCQlDaXJjbGUoWzAuMCwgMC4wXSwgY2lyY2xlUiksCgkJCWUKCQldLkxpbmVEcmF3aW5nCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _circleR = 16.0;
    let _dotR = 1.0;
    let _n = _size_1(_self);
    let _c = _collect_2(
      _hyphenMinus_2(1.0, _normalizeRange_2(_self, [0.0, 1.0])),
      _greyLevelOrTransparent_1,
    );
    let _p = _rotateRight_1(
      _reverse_1(_circlePoints_4(_n, [0.0, 0.0], _circleR, _pi_1(0.5))),
    );
    let _e = _toCollect_3(
      1n,
      _n,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _AnnotatedGeometry_2(
          _Circle_2(_at_2(_p, _each), _dotR),
          _Record_1([["fillColour", _at_2(_c, _each)]]),
        );
      }, ["each"]),
    );
    return _LineDrawing_1([_Circle_2([0.0, 0.0], _circleR), _e]);
  }, ["self"]),
], [
  ["necklacePlot"],
  ["self", "modulus"],
  "eyA6c2VsZiA6bW9kdWx1cyB8CgkJMEwudG9Db2xsZWN0KG1vZHVsdXMgLSAxTCkgeyA6ZWFjaCB8CgkJCXNlbGYuaW5jbHVkZXMoZWFjaCkuYm9vbGUKCQl9Lm5lY2tsYWNlUGxvdAoJfQ==",
  sl.annotateFunction(function (_self, _modulus) {
    /* Statements */
    return _necklacePlot_1(
      _toCollect_3(
        0n,
        _hyphenMinus_2(_modulus, 1n),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _boole_1(_includes_2(_self, _each));
        }, ["each"]),
      ),
    );
  }, ["self", "modulus"]),
]]);
_declareMethodList_3(["ResidueSet"], "Plot", [[
  ["necklacePlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJbmVja2xhY2VQbG90KAoJCQlzZWxmLnBvc2l0aW9uVmVjdG9yLAoJCQlzZWxmLm1vZHVsdXMKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _necklacePlot_2(_positionVector_1(_self), _modulus_1(_self));
  }, ["self"]),
], [
  ["residueSetPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJcmVzaWR1ZVNldFBsb3QoCgkJCXNlbGYucG9zaXRpb25WZWN0b3IsCgkJCXNlbGYubW9kdWx1cwoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _residueSetPlot_2(_positionVector_1(_self), _modulus_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["BitSet"], "Plot", [[
  ["necklacePlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJbmVja2xhY2VQbG90KAoJCQlzZWxmLnBvc2l0aW9uVmVjdG9yLAoJCQlzZWxmLmNhcGFjaXR5CgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _necklacePlot_2(_positionVector_1(_self), _capacity_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["Record"], "Plot", [[
  ["signalPlot"],
  ["o"],
  "eyA6byB8CgkJbGV0IHkgPSBvWydkYXRhJ107CgkJbGV0IFthLCBiXSA9IG9bJ2RvbWFpbiddLm1pbk1heDsKCQlsZXQgcGxvdC8xID0gb1sncGxvdFR5cGUnXS5jYXNlT2YoCgkJCSgKCQkJCSdMaW5lJzogeyBsaW5lUGxvdC8xIH0sCgkJCQknU3RlcCc6IHsgc3RlcFBsb3QvMSB9CgkJCSkKCQkpOwoJCWxldCBjID0gYiAtIGE7CgkJeS5pc1ZlY3Rvci5pZiB7CgkJCXkucGxvdAoJCX0gewoJCQlsZXQgbiA9IHkuc2l6ZTsKCQkJbGV0IHogPSAxLjE1OwoJCQl5LndpdGhJbmRleENvbGxlY3QgeyA6ZWFjaCA6aSB8CgkJCQllYWNoICsgKChuIC0gaSkgKiBjICogeikKCQkJfS5wbG90CgkJfQoJfQ==",
  sl.annotateFunction(function (_o) {
    /* Statements */
    let _y = _at_2(_o, "data");
    let __SplVar36 = _assertIsOfSize_2(_minMax_1(_at_2(_o, "domain")), 2n);
    let _a = _at_2(__SplVar36, 1n);
    let _b = _at_2(__SplVar36, 2n);
    let _plot_1 = _caseOf_2(
      _at_2(_o, "plotType"),
      _Record_1([[
        "Line",
        sl.annotateFunction(function () {
          /* Statements */
          return _linePlot_1;
        }, []),
      ], [
        "Step",
        sl.annotateFunction(function () {
          /* Statements */
          return _stepPlot_1;
        }, []),
      ]]),
    );
    sl.splArityCheck(_plot_1, 1, "Initializer: _plot_1");
    let _c = _hyphenMinus_2(_b, _a);
    return _if_3(
      _isVector_1(_y),
      sl.annotateFunction(function () {
        /* Statements */
        return _plot_1(_y);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _n = _size_1(_y);
        let _z = 1.15;
        return _plot_1(
          _withIndexCollect_2(
            _y,
            sl.annotateFunction(function (_each, _i) {
              /* Statements */
              return _plusSign_2(
                _each,
                _asterisk_2(_asterisk_2(_hyphenMinus_2(_n, _i), _c), _z),
              );
            }, ["each", "i"]),
          ),
        );
      }, []),
    );
  }, ["o"]),
]]);
_declareMethodList_3(["List"], "Plot", [[
  ["triangularArrayPlot"],
  ["a"],
  "eyA6YSB8CgkJbGV0IG4gPSBhLnNpemU7CgkJbGV0IGsgPSBhWzFMXS5zaXplOwoJCWxldCBrU3RlcCA9IDFMOwoJCWxldCB4MCA9IChuIC0gMUwpIC8gMi4wOwoJCWxldCB4U3RlcCA9IC0xLjA7CgkJbGV0IHQgPSBbXTsKCQlsZXQgeSA9IG47CgkJKGsgIT0gMUwpLmlmVHJ1ZSB7CgkJCXgwIDo9IDAuMDsKCQkJeFN0ZXAgOj0gMS4wOwoJCQlrU3RlcCA6PSAtMS4wCgkJfTsKCQkxTC50b0RvKG4pIHsgOmkgfAoJCQlsZXQgeCA9IHgwICsgKChpIC0gMS4wKSAqIDAuNSk7CgkJCTFMLnRvRG8oaykgeyA6aiB8CgkJCQlsZXQgZSA9IGFbaV1bal07CgkJCQl0LmFkZCEoCgkJCQkJKGUgPSAwLjApLmlmIHsKCQkJCQkJQW5ub3RhdGVkR2VvbWV0cnkoCgkJCQkJCQlDaXJjbGUoW3gsIHldLCAwLjQpLAoJCQkJCQkJKAoJCQkJCQkJCXN0cm9rZUNvbG91cjoKCQkJCQkJCQlSZ2JDb2xvdXIoWzAuNSwgMC41LCAwLjVdLCAwLjc1KQoJCQkJCQkJKQoJCQkJCQkpCgkJCQkJfSB7CgkJCQkJCUFubm90YXRlZEdlb21ldHJ5KAoJCQkJCQkJQ2lyY2xlKFt4LCB5XSwgMC40KSwKCQkJCQkJCSgKCQkJCQkJCQlmaWxsQ29sb3VyOiAoMS4wIC0gZSkuZ3JleUxldmVsCgkJCQkJCQkpCgkJCQkJCSkKCQkJCQl9CgkJCQkpOwoJCQkJeCA6PSB4ICsgeFN0ZXAKCQkJfTsKCQkJayA6PSBrICsga1N0ZXA7CgkJCXkgOj0geSAtIDEuMAoJCX07CgkJR2VvbWV0cnlDb2xsZWN0aW9uKHQpCgl9",
  sl.annotateFunction(function (_a) {
    /* Statements */
    let _n = _size_1(_a);
    let _k = _size_1(_at_2(_a, 1n));
    let _kStep = 1n;
    let _x0 = _solidus_2(_hyphenMinus_2(_n, 1n), 2.0);
    let _xStep = -1.0;
    let _t = [];
    let _y = _n;
    _ifTrue_2(
      _exclamationMarkEqualsSign_2(_k, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        _x0 = 0.0;
        _xStep = 1.0;
        return _kStep = -1.0;
      }, []),
    );
    _toDo_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _x = _plusSign_2(_x0, _asterisk_2(_hyphenMinus_2(_i, 1.0), 0.5));
        _toDo_3(
          1n,
          _k,
          sl.annotateFunction(function (_j) {
            /* Statements */
            let _e = _at_2(_at_2(_a, _i), _j);
            _addInPlace_2(
              _t,
              _if_3(
                _equalsSign_2(_e, 0.0),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _AnnotatedGeometry_2(
                    _Circle_2([_x, _y], 0.4),
                    _Record_1([[
                      "strokeColour",
                      _RgbColour_2([0.5, 0.5, 0.5], 0.75),
                    ]]),
                  );
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _AnnotatedGeometry_2(
                    _Circle_2([_x, _y], 0.4),
                    _Record_1([[
                      "fillColour",
                      _greyLevel_1(_hyphenMinus_2(1.0, _e)),
                    ]]),
                  );
                }, []),
              ),
            );
            return _x = _plusSign_2(_x, _xStep);
          }, ["j"]),
        );
        _k = _plusSign_2(_k, _kStep);
        return _y = _hyphenMinus_2(_y, 1.0);
      }, ["i"]),
    );
    return _GeometryCollection_1(_t);
  }, ["a"]),
]]);
_declareMethodList_3(["List"], "Plot", [[
  ["partitionPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLnN1bShzaXplLzEpOwoJCWxldCBwID0gY2lyY2xlUG9pbnRzKG4sIFswLjAsIDAuMF0sIDEwMC4wLCAwLjApOwoJCWxldCBjID0gQ2lyY2xlKFswLjAsIDAuMF0sIDEwMC4wKTsKCQlsZXQgbCA9IHNlbGYuY29sbGVjdCB7IDphIHwKCQkJbGV0IGIgPSBwLmF0QWxsKGEpOwoJCQlsZXQgayA9IGEuc2l6ZTsKCQkJKGsgPSAxTCkuaWYgewoJCQkJRGlzayhiWzFdLCAyLjApCgkJCX0gewoJCQkJKGsgPSAyTCkuaWYgewoJCQkJCUxpbmUoYikKCQkJCX0gewoJCQkJCVBvbHlnb24oYikKCQkJCX0KCQkJfQoJCX07CgkJR2VvbWV0cnlDb2xsZWN0aW9uKFtsLCBwLlBvaW50U2V0LCBjXSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _sum_2(_self, _size_1);
    let _p = _circlePoints_4(_n, [0.0, 0.0], 100.0, 0.0);
    let _c = _Circle_2([0.0, 0.0], 100.0);
    let _l = _collect_2(
      _self,
      sl.annotateFunction(function (_a) {
        /* Statements */
        let _b = _atAll_2(_p, _a);
        let _k = _size_1(_a);
        return _if_3(
          _equalsSign_2(_k, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _Disk_2(_at_2(_b, 1n), 2.0);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _equalsSign_2(_k, 2n),
              sl.annotateFunction(function () {
                /* Statements */
                return _Line_1(_b);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _Polygon_1(_b);
              }, []),
            );
          }, []),
        );
      }, ["a"]),
    );
    return _GeometryCollection_1([_l, _PointSet_1(_p), _c]);
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Plot", [[
  ["murasakiDiagram"],
  ["p"],
  "eyA6cCB8CgkJbGV0IGMgPSBwLm11cmFzYWtpRGlhZ3JhbUNvbmZpZ3VyYXRpb247CgkJbGV0IGcgPSBbXTsKCQljLmRvIHsgOmVhY2ggfAoJCQlsZXQgW3ksIHhMaXN0XSA9IGVhY2g7CgkJCXkgOj0geSAqIDMuNTsKCQkJeExpc3QuZG8geyA6eCB8CgkJCQlnLmFkZCEoTGluZShbeCAwLjA7IHggeV0pKQoJCQl9OwoJCQlnLmFkZCEoTGluZShbeExpc3QuZmlyc3QgeTsgeExpc3QubGFzdCB5XSkpCgkJfTsKCQlHZW9tZXRyeUNvbGxlY3Rpb24oZykKCX0=",
  sl.annotateFunction(function (_p) {
    /* Statements */
    let _c = _murasakiDiagramConfiguration_1(_p);
    let _g = [];
    _do_2(
      _c,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar37 = _assertIsOfSize_2(_each, 2n);
        let _y = _at_2(__SplVar37, 1n);
        let _xList = _at_2(__SplVar37, 2n);
        _y = _asterisk_2(_y, 3.5);
        _do_2(
          _xList,
          sl.annotateFunction(function (_x) {
            /* Statements */
            return _addInPlace_2(_g, _Line_1([[_x, 0.0], [_x, _y]]));
          }, ["x"]),
        );
        return _addInPlace_2(
          _g,
          _Line_1([[_first_1(_xList), _y], [_last_1(_xList), _y]]),
        );
      }, ["each"]),
    );
    return _GeometryCollection_1(_g);
  }, ["p"]),
], [
  ["murasakiDiagramConfiguration"],
  ["p"],
  "eyA6cCB8CgkJLyogaHR0cHM6Ly9naXRodWIuY29tL29sb29uZXkvZ2VuamlrbyAqLwoJCWxldCBpbnRlcnZhbHNPdmVybGFwID0geyA6YSA6YiB8CgkJCShhLm1heCA8IGIubWluIHwgeyBiLm1heCA8IGEubWluIH0pLm5vdAoJCX07CgkJbGV0IHZhbGlkYXRlRGlhZ3JhbSA9IHsgOmQgfAoJCQlsZXQgbiA9IGQuc2l6ZTsKCQkJbiA8IDJMIHwgewoJCQkJUmFuZ2UoMUwsIG4gLSAxTCkuYWxsU2F0aXNmeSB7IDppIHwKCQkJCQlSYW5nZShpICsgMUwsIG4pLm5vbmVTYXRpc2Z5IHsgOmogfAoJCQkJCQlsZXQgYSA9IGRbaV07CgkJCQkJCWxldCBiID0gZFtqXTsKCQkJCQkJYVsxTF0gPSBiWzFMXSAmIHsKCQkJCQkJCWludGVydmFsc092ZXJsYXAoYVsyXSwgYlsyXSkKCQkJCQkJfQoJCQkJCX0KCQkJCX0KCQkJfQoJCX07CgkJbGV0IGlzTmVzdGVkV2l0aGluID0geyA6YSA6YiB8CgkJCWEubWluID4gYi5taW4gJiB7IGEubWF4IDwgYi5tYXggfQoJCX07CgkJbGV0IGJlc3RDb3N0ID0gSW5maW5pdHk7CgkJbGV0IGJlc3REaWFncmFtID0gbmlsOwoJCWxldCBoZWlnaHRzID0gKFswTCAuLiBwLnNpemUgLSAxTF0ucmV2ZXJzZSAqIDAuMikgKyAxLjA7CgkJaGVpZ2h0cy50dXBsZXMocC5zaXplKS5kbyB7IDpoIHwKCQkJbGV0IGNhbmRpZGF0ZSA9IFtoLCBwXS50cmFuc3Bvc2U7CgkJCWNhbmRpZGF0ZS52YWxpZGF0ZURpYWdyYW0uaWZUcnVlIHsKCQkJCWxldCBjb3N0ID0gMC4wIC0gY2FuZGlkYXRlLnN1bShmaXJzdC8xKTsKCQkJCWNhbmRpZGF0ZS5kbyB7IDphIHwKCQkJCQljYW5kaWRhdGUuZG8geyA6YiB8CgkJCQkJCSgKCQkJCQkJCWlzTmVzdGVkV2l0aGluKGFbMl0sIGJbMl0pICYgewoJCQkJCQkJCWFbMUxdID4gYlsxTF0KCQkJCQkJCX0KCQkJCQkJKS5pZlRydWUgewoJCQkJCQkJY29zdCA6PSBjb3N0ICsgMS4wCgkJCQkJCX0KCQkJCQl9CgkJCQl9OwoJCQkJKGNvc3QgPCBiZXN0Q29zdCkuaWZUcnVlIHsKCQkJCQliZXN0Q29zdCA6PSBjb3N0OwoJCQkJCWJlc3REaWFncmFtIDo9IGNhbmRpZGF0ZQoJCQkJfQoJCQl9CgkJfTsKCQliZXN0RGlhZ3JhbQoJfQ==",
  sl.annotateFunction(function (_p) {
    /* Statements */
    let _intervalsOverlap_2 = sl.annotateFunction(function (_a, _b) {
      /* Statements */
      return _not_1(
        _verticalLine_2(
          _lessThanSign_2(_max_1(_a), _min_1(_b)),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(_max_1(_b), _min_1(_a));
          }, []),
        ),
      );
    }, ["a", "b"]);
    sl.splArityCheck(
      _intervalsOverlap_2,
      2,
      "Initializer: _intervalsOverlap_2",
    );
    let _validateDiagram_1 = sl.annotateFunction(function (_d) {
      /* Statements */
      let _n = _size_1(_d);
      return _verticalLine_2(
        _lessThanSign_2(_n, 2n),
        sl.annotateFunction(function () {
          /* Statements */
          return _allSatisfy_2(
            _Range_2(1n, _hyphenMinus_2(_n, 1n)),
            sl.annotateFunction(function (_i) {
              /* Statements */
              return _noneSatisfy_2(
                _Range_2(_plusSign_2(_i, 1n), _n),
                sl.annotateFunction(function (_j) {
                  /* Statements */
                  let _a = _at_2(_d, _i);
                  let _b = _at_2(_d, _j);
                  return _ampersand_2(
                    _equalsSign_2(_at_2(_a, 1n), _at_2(_b, 1n)),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _intervalsOverlap_2(_at_2(_a, 2n), _at_2(_b, 2n));
                    }, []),
                  );
                }, ["j"]),
              );
            }, ["i"]),
          );
        }, []),
      );
    }, ["d"]);
    sl.splArityCheck(_validateDiagram_1, 1, "Initializer: _validateDiagram_1");
    let _isNestedWithin_2 = sl.annotateFunction(function (_a, _b) {
      /* Statements */
      return _ampersand_2(
        _greaterThanSign_2(_min_1(_a), _min_1(_b)),
        sl.annotateFunction(function () {
          /* Statements */
          return _lessThanSign_2(_max_1(_a), _max_1(_b));
        }, []),
      );
    }, ["a", "b"]);
    sl.splArityCheck(_isNestedWithin_2, 2, "Initializer: _isNestedWithin_2");
    let _bestCost = Infinity;
    let _bestDiagram = null;
    let _heights = _plusSign_2(
      _asterisk_2(
        _reverse_1(_listRange_2(0n, _hyphenMinus_2(_size_1(_p), 1n))),
        0.2,
      ),
      1.0,
    );
    _do_2(
      _tuples_2(_heights, _size_1(_p)),
      sl.annotateFunction(function (_h) {
        /* Statements */
        let _candidate = _transpose_1([_h, _p]);
        return _ifTrue_2(
          _validateDiagram_1(_candidate),
          sl.annotateFunction(function () {
            /* Statements */
            let _cost = _hyphenMinus_2(0.0, _sum_2(_candidate, _first_1));
            _do_2(
              _candidate,
              sl.annotateFunction(function (_a) {
                /* Statements */
                return _do_2(
                  _candidate,
                  sl.annotateFunction(function (_b) {
                    /* Statements */
                    return _ifTrue_2(
                      _ampersand_2(
                        _isNestedWithin_2(_at_2(_a, 2n), _at_2(_b, 2n)),
                        sl.annotateFunction(function () {
                          /* Statements */
                          return _greaterThanSign_2(
                            _at_2(_a, 1n),
                            _at_2(_b, 1n),
                          );
                        }, []),
                      ),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _cost = _plusSign_2(_cost, 1.0);
                      }, []),
                    );
                  }, ["b"]),
                );
              }, ["a"]),
            );
            return _ifTrue_2(
              _lessThanSign_2(_cost, _bestCost),
              sl.annotateFunction(function () {
                /* Statements */
                _bestCost = _cost;
                return _bestDiagram = _candidate;
              }, []),
            );
          }, []),
        );
      }, ["h"]),
    );
    return _bestDiagram;
  }, ["p"]),
]]);
_declareMethodList_3(["List", "Range"], "Plot", [[
  ["divisorPlot"],
  ["xRange", "yRange"],
  "eyA6eFJhbmdlIDp5UmFuZ2UgfAoJCWxldCB4TWluID0geFJhbmdlLm1pbjsKCQl5UmFuZ2UuY29sbGVjdCB7IDp5IHwKCQkJeFJhbmdlLnNlbGVjdCB7IDp4IHwKCQkJCXguZGl2aXNpYmxlKHkpCgkJCX0uY29sbGVjdCB7IDp4IHwKCQkJCVt4IC0geE1pbiwgeV0KCQkJfQoJCX0uY2F0ZW5hdGUuc2NhdHRlclBsb3QKCX0=",
  sl.annotateFunction(function (_xRange, _yRange) {
    /* Statements */
    let _xMin = _min_1(_xRange);
    return _scatterPlot_1(
      _catenate_1(_collect_2(
        _yRange,
        sl.annotateFunction(function (_y) {
          /* Statements */
          return _collect_2(
            _select_2(
              _xRange,
              sl.annotateFunction(function (_x) {
                /* Statements */
                return _divisible_2(_x, _y);
              }, ["x"]),
            ),
            sl.annotateFunction(function (_x) {
              /* Statements */
              return [_hyphenMinus_2(_x, _xMin), _y];
            }, ["x"]),
          );
        }, ["y"]),
      )),
    );
  }, ["xRange", "yRange"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Plot", [[
  ["fareyDiagram"],
  ["n", "kind"],
  "eyA6biA6a2luZCB8CgkJa2luZC5jYXNlT2YoCgkJCVsKCQkJCSdTcXVhcmUnIC0+IHsgbi5mYXJleURpYWdyYW1TcXVhcmUgfQoJCQldCgkJKQoJfQ==",
  sl.annotateFunction(function (_n, _kind) {
    /* Statements */
    return _caseOf_2(_kind, [
      _hyphenMinusGreaterThanSign_2(
        "Square",
        sl.annotateFunction(function () {
          /* Statements */
          return _fareyDiagramSquare_1(_n);
        }, []),
      ),
    ]);
  }, ["n", "kind"]),
], [
  ["fareyDiagramSquare"],
  ["n"],
  "eyA6biB8CgkJbGV0IGwgPSBbXTsKCQkyTC50b0RvKG4pIHsgOmkgfAoJCQlsZXQgZiA9IGkuZmFyZXlTZXF1ZW5jZTsKCQkJbGV0IGsgPSBmLnNpemU7CgkJCTFMLnRvRG8oaykgeyA6aiB8CgkJCQkoZltqXS5kZW5vbWluYXRvciA9IGkpLmlmVHJ1ZSB7CgkJCQkJbGV0IHEgPSBmW2pdOwoJCQkJCWxldCBwID0gZltqIC0gMUxdOwoJCQkJCWxldCByID0gZltqICsgMUxdOwoJCQkJCWxldCBzID0gcS5kZW5vbWluYXRvci5yZWNpcHJvY2FsOwoJCQkJCWwuYWRkISgKCQkJCQkJTGluZVsKCQkJCQkJCXEgMC8xOwoJCQkJCQkJcSBzCgkJCQkJCV0KCQkJCQkpOwoJCQkJCWwuYWRkISgKCQkJCQkJTGluZVsKCQkJCQkJCXAgMC8xOwoJCQkJCQkJcSBzOwoJCQkJCQkJciAwLzEKCQkJCQkJXQoJCQkJCSk7CgkJCQkJbC5hZGQhKAoJCQkJCQlMaW5lWwoJCQkJCQkJcCBwLmRlbm9taW5hdG9yLnJlY2lwcm9jYWw7CgkJCQkJCQlxIDAvMTsKCQkJCQkJCXIgci5kZW5vbWluYXRvci5yZWNpcHJvY2FsCgkJCQkJCV0KCQkJCQkpOwoJCQkJCShwID0gMC8xKS5pZlRydWUgewoJCQkJCQlsLmFkZCEoCgkJCQkJCQlMaW5lKFswLzEgMS8xOyBxIHNdKQoJCQkJCQkpCgkJCQkJfTsKCQkJCQkociA9IDEvMSkuaWZUcnVlIHsKCQkJCQkJbC5hZGQhKAoJCQkJCQkJTGluZShbcSBzOyAxLzEgMS8xXSkKCQkJCQkJKQoJCQkJCX0KCQkJCX0KCQkJfQoJCX07CgkJR2VvbWV0cnlDb2xsZWN0aW9uKAoJCQlbCgkJCQlSZWN0YW5nbGUoWzAvMSAwLzFdLCBbMS8xIDEvMV0pLAoJCQkJbAoJCQldCgkJKQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _l = [];
    _toDo_3(
      2n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _f = _fareySequence_1(_i);
        let _k = _size_1(_f);
        return _toDo_3(
          1n,
          _k,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _ifTrue_2(
              _equalsSign_2(_denominator_1(_at_2(_f, _j)), _i),
              sl.annotateFunction(function () {
                /* Statements */
                let _q = _at_2(_f, _j);
                let _p = _at_2(_f, _hyphenMinus_2(_j, 1n));
                let _r = _at_2(_f, _plusSign_2(_j, 1n));
                let _s = _reciprocal_1(_denominator_1(_q));
                _addInPlace_2(
                  _l,
                  _Line_1([[_q, _Fraction_2(0n, 1n)], [_q, _s]]),
                );
                _addInPlace_2(
                  _l,
                  _Line_1([[_p, _Fraction_2(0n, 1n)], [_q, _s], [
                    _r,
                    _Fraction_2(0n, 1n),
                  ]]),
                );
                _addInPlace_2(
                  _l,
                  _Line_1([[_p, _reciprocal_1(_denominator_1(_p))], [
                    _q,
                    _Fraction_2(0n, 1n),
                  ], [_r, _reciprocal_1(_denominator_1(_r))]]),
                );
                _ifTrue_2(
                  _equalsSign_2(_p, _Fraction_2(0n, 1n)),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _addInPlace_2(
                      _l,
                      _Line_1([[_Fraction_2(0n, 1n), _Fraction_2(1n, 1n)], [
                        _q,
                        _s,
                      ]]),
                    );
                  }, []),
                );
                return _ifTrue_2(
                  _equalsSign_2(_r, _Fraction_2(1n, 1n)),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _addInPlace_2(
                      _l,
                      _Line_1([[_q, _s], [
                        _Fraction_2(1n, 1n),
                        _Fraction_2(1n, 1n),
                      ]]),
                    );
                  }, []),
                );
              }, []),
            );
          }, ["j"]),
        );
      }, ["i"]),
    );
    return _GeometryCollection_1([
      _Rectangle_2([_Fraction_2(0n, 1n), _Fraction_2(0n, 1n)], [
        _Fraction_2(1n, 1n),
        _Fraction_2(1n, 1n),
      ]),
      _l,
    ]);
  }, ["n"]),
]]);
_declareMethodList_3(["List"], "Plot", [[
  ["integerSequencePlot"],
  ["self", "kind"],
  "eyA6c2VsZiA6a2luZCB8CgkJc2VsZgoJCS5pbnRlZ2VyU2VxdWVuY2VNYXRyaXgoa2luZCkKCQkubWF0cml4UGxvdAoJfQ==",
  sl.annotateFunction(function (_self, _kind) {
    /* Statements */
    return _matrixPlot_1(_integerSequenceMatrix_2(_self, _kind));
  }, ["self", "kind"]),
], [
  ["integerSequencePlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlZ2VyU2VxdWVuY2VQbG90KCdSb3dSZXZlcnNlJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _integerSequencePlot_2(_self, "RowReverse");
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Plot", [[
  ["spokePlot"],
  ["n", "x"],
  "eyA6biA6eCB8CgkJbGV0IHAgPSBuLmNpcmNsZVBvaW50cyhbMC4wLCAwLjBdLCAxLjAsICgyLjAgLyAzLjApLnBpKTsKCQlbCgkJCUNpcmNsZShbMC4wLCAwLjBdLCAxLjApLAoJCQlQb2ludENsb3VkKHApLAoJCQl4LmNvbGxlY3QgeyA6aSB8CgkJCQlMaW5lKFtwLmF0V3JhcChuIC0gaSksIFswLjAsIDAuMF1dKQoJCQl9CgkJXS5MaW5lRHJhd2luZwoJfQ==",
  sl.annotateFunction(function (_n, _x) {
    /* Statements */
    let _p = _circlePoints_4(_n, [0.0, 0.0], 1.0, _pi_1(_solidus_2(2.0, 3.0)));
    return _LineDrawing_1([
      _Circle_2([0.0, 0.0], 1.0),
      _PointCloud_1(_p),
      _collect_2(
        _x,
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _Line_1([_atWrap_2(_p, _hyphenMinus_2(_n, _i)), [0.0, 0.0]]);
        }, ["i"]),
      ),
    ]);
  }, ["n", "x"]),
]]);
_declareMethodList_3(["List"], "Plot", [[
  ["spokePlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlDaXJjbGUoWzAuMCwgMC4wXSwgMS4wKSwKCQkJQ2lyY2xlKFswLjAsIDAuMF0sIDIuMCksCgkJCXNlbGYudHJhbnNwb3NlLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQlsZXQgW3AsIHFdID0gZWFjaDsKCQkJCWxldCBhID0gWzEuMCwgcF0uZnJvbVBvbGFyQ29vcmRpbmF0ZXM7CgkJCQlsZXQgYiA9IFsyLjAsIHFdLmZyb21Qb2xhckNvb3JkaW5hdGVzOwoJCQkJWwoJCQkJCUxpbmUoW2EsIGJdKSwKCQkJCQlQb2ludENsb3VkKFthLCBiXSkKCQkJCV0KCQkJfQoJCV0uTGluZURyYXdpbmcKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _LineDrawing_1([
      _Circle_2([0.0, 0.0], 1.0),
      _Circle_2([0.0, 0.0], 2.0),
      _collect_2(
        _transpose_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          let __SplVar38 = _assertIsOfSize_2(_each, 2n);
          let _p = _at_2(__SplVar38, 1n);
          let _q = _at_2(__SplVar38, 2n);
          let _a = _fromPolarCoordinates_1([1.0, _p]);
          let _b = _fromPolarCoordinates_1([2.0, _q]);
          return [_Line_1([_a, _b]), _PointCloud_1([_a, _b])];
        }, ["each"]),
      ),
    ]);
  }, ["self"]),
]]);
_declareMethodList_3(["ResidueSet"], "Plot", [[
  ["spokePlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3Bva2VQbG90KHNlbGYubW9kdWx1cywgc2VsZi5wb3NpdGlvblZlY3RvcikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _spokePlot_2(_modulus_1(_self), _positionVector_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Plot", [[
  ["denseScatterPlot"],
  ["self", "shape"],
  "eyA6c2VsZiA6c2hhcGUgfAoJCWxldCBbdywgaF0gPSBzaGFwZTsKCQlsZXQgW3gsIHldID0gWwoJCQl7IHNlbGYuaXNWZWN0b3IgfSAtPiB7CgkJCQlbCgkJCQkJWzFMIC4uIHNlbGYuc2l6ZV0sCgkJCQkJc2VsZgoJCQkJXQoJCQl9LAoJCQl7IHNlbGYuaXNNYXRyaXggfSAtPiB7CgkJCQlzZWxmLnRyYW5zcG9zZQoJCQl9LAoJCQl7IHRydWUgfSAtPiB7CgkJCQlzZWxmLmVycm9yKCdkZW5zZVNjYXR0ZXJQbG90OiBub3QgdmVjdG9yIG9yIG1hdHJpeCcpCgkJCX0KCQldLndoaWNoOwoJCWxldCBrID0geC5zaXplOwoJCWxldCBtID0gW2gsIHddLnplcm9NYXRyaXg7CgkJbGV0IFt4TWluLCB4TWF4XSA9IHgubWluTWF4OwoJCWxldCB4UmFuZ2UgPSB4TWF4IC0geE1pbjsKCQlsZXQgeFNjYWxhciA9ICh3IC0gMUwpIC8geFJhbmdlOwoJCWxldCBbeU1pbiwgeU1heF0gPSB5Lm1pbk1heDsKCQlsZXQgeVJhbmdlID0geU1heCAtIHlNaW47CgkJbGV0IHlTY2FsYXIgPSAoaCAtIDFMKSAvIHlSYW5nZTsKCQkvKlt4TWluLHhNYXgseFJhbmdlLHhTY2FsYXIseU1pbix5TWF4LHlSYW5nZSx5U2NhbGFyXS5wcmludExpbmU7Ki8KCQkxTC50b0RvKGspIHsgOmkgfAoJCQlsZXQgciA9ICgoeVtpXSAtIHlNaW4pICogeVNjYWxhcikucm91bmQ7CgkJCWxldCBjID0gKCh4W2ldIC0geE1pbikgKiB4U2NhbGFyKS5yb3VuZDsKCQkJLypbaSwgeVtpXSwgciwgeFtpXSwgY10ucHJpbnRMaW5lOyovCgkJCW1baCAtIHJdW2MgKyAxTF0gOj0gMUwKCQl9OwoJCW0uQml0bWFwCgl9",
  sl.annotateFunction(function (_self, _shape) {
    /* Statements */
    let __SplVar39 = _assertIsOfSize_2(_shape, 2n);
    let _w = _at_2(__SplVar39, 1n);
    let _h = _at_2(__SplVar39, 2n);
    let __SplVar40 = _assertIsOfSize_2(
      _which_1([
        _hyphenMinusGreaterThanSign_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _isVector_1(_self);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return [_listRange_2(1n, _size_1(_self)), _self];
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _isMatrix_1(_self);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _transpose_1(_self);
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          sl.annotateFunction(function () {
            /* Statements */
            return true;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "denseScatterPlot: not vector or matrix");
          }, []),
        ),
      ]),
      2n,
    );
    let _x = _at_2(__SplVar40, 1n);
    let _y = _at_2(__SplVar40, 2n);
    let _k = _size_1(_x);
    let _m = _zeroMatrix_1([_h, _w]);
    let __SplVar41 = _assertIsOfSize_2(_minMax_1(_x), 2n);
    let _xMin = _at_2(__SplVar41, 1n);
    let _xMax = _at_2(__SplVar41, 2n);
    let _xRange = _hyphenMinus_2(_xMax, _xMin);
    let _xScalar = _solidus_2(_hyphenMinus_2(_w, 1n), _xRange);
    let __SplVar42 = _assertIsOfSize_2(_minMax_1(_y), 2n);
    let _yMin = _at_2(__SplVar42, 1n);
    let _yMax = _at_2(__SplVar42, 2n);
    let _yRange = _hyphenMinus_2(_yMax, _yMin);
    let _yScalar = _solidus_2(_hyphenMinus_2(_h, 1n), _yRange);
    _toDo_3(
      1n,
      _k,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _r = _round_1(
          _asterisk_2(_hyphenMinus_2(_at_2(_y, _i), _yMin), _yScalar),
        );
        let _c = _round_1(
          _asterisk_2(_hyphenMinus_2(_at_2(_x, _i), _xMin), _xScalar),
        );
        return _putInPlace_3(
          _at_2(_m, _hyphenMinus_2(_h, _r)),
          _plusSign_2(_c, 1n),
          1n,
        );
      }, ["i"]),
    );
    return _Bitmap_1(_m);
  }, ["self", "shape"]),
], [
  ["denseScatterPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZW5zZVNjYXR0ZXJQbG90KFsyNTBMLCAxNTVMXSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _denseScatterPlot_2(_self, [250n, 155n]);
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Plot", [[
  ["mosaicPlot"],
  ["rowData"],
  "eyA6cm93RGF0YSB8CgkJbGV0IHJvd0NvdW50ID0gcm93RGF0YS5yb3dDb3VudDsKCQlsZXQgY29sdW1uQ291bnQgPSByb3dEYXRhLmNvbHVtbkNvdW50OwoJCWxldCBzY2FsZWRSb3dEYXRhID0gcm93RGF0YS5jb2xsZWN0IHsgOnJvdyB8CgkJCXJvdyAqICgxMDAuMCAvIHJvdy5zdW0pCgkJfTsKCQlsZXQgcm93U3VtcyA9IHJvd0RhdGEuY29sbGVjdChzdW0vMSk7CgkJbGV0IHJvd1N1bU1heCA9IHJvd1N1bXMubWF4OwoJCWxldCByb3dIZWlnaHQgPSAxMC4wOwoJCWxldCBnYXBTaXplID0gMS41OwoJCWxldCByb3dIZWlnaHRzID0gcm93U3Vtcy5yZXZlcnNlICogKHJvd0hlaWdodCAvIHJvd1N1bU1heCk7CgkJbGV0IHlDb29yZGluYXRlcyA9IHJvd0hlaWdodHMuY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaCArIGdhcFNpemUKCQl9LnNjYW5MZWZ0KCssIDAuMCk7CgkJbGV0IHhDb29yZGluYXRlcyA9IHNjYWxlZFJvd0RhdGEuY29sbGVjdCB7IDpyb3cgfAoJCQlyb3cuY29sbGVjdCB7IDplYWNoIHwKCQkJCWVhY2ggKyBnYXBTaXplCgkJCX0uc2NhbkxlZnQoKywgMC4wKQoJCX07CgkJeyA6aSA6aiB8CgkJCWxldCBrID0gcm93Q291bnQgLSBpICsgMUw7CgkJCWxldCB4MSA9IHhDb29yZGluYXRlc1trXVtqXTsKCQkJbGV0IHgyID0geDEgKyBzY2FsZWRSb3dEYXRhW2tdW2pdOwoJCQlsZXQgeTEgPSB5Q29vcmRpbmF0ZXNbaV07CgkJCWxldCB5MiA9IHkxICsgcm93SGVpZ2h0c1tpXTsKCQkJUmVjdGFuZ2xlKFt4MSwgeTFdLCBbeDIsIHkyXSkKCQl9LnRhYmxlKAoJCQlbMUwgLi4gcm93Q291bnRdLAoJCQlbMUwgLi4gY29sdW1uQ291bnRdCgkJKS5HZW9tZXRyeUNvbGxlY3Rpb24KCX0=",
  sl.annotateFunction(function (_rowData) {
    /* Statements */
    let _rowCount = _rowCount_1(_rowData);
    let _columnCount = _columnCount_1(_rowData);
    let _scaledRowData = _collect_2(
      _rowData,
      sl.annotateFunction(function (_row) {
        /* Statements */
        return _asterisk_2(_row, _solidus_2(100.0, _sum_1(_row)));
      }, ["row"]),
    );
    let _rowSums = _collect_2(_rowData, _sum_1);
    let _rowSumMax = _max_1(_rowSums);
    let _rowHeight = 10.0;
    let _gapSize = 1.5;
    let _rowHeights = _asterisk_2(
      _reverse_1(_rowSums),
      _solidus_2(_rowHeight, _rowSumMax),
    );
    let _yCoordinates = _scanLeft_3(
      _collect_2(
        _rowHeights,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _plusSign_2(_each, _gapSize);
        }, ["each"]),
      ),
      _plusSign_2,
      0.0,
    );
    let _xCoordinates = _collect_2(
      _scaledRowData,
      sl.annotateFunction(function (_row) {
        /* Statements */
        return _scanLeft_3(
          _collect_2(
            _row,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _plusSign_2(_each, _gapSize);
            }, ["each"]),
          ),
          _plusSign_2,
          0.0,
        );
      }, ["row"]),
    );
    return _GeometryCollection_1(
      _table_3(
        sl.annotateFunction(function (_i, _j) {
          /* Statements */
          let _k = _plusSign_2(_hyphenMinus_2(_rowCount, _i), 1n);
          let _x1 = _at_2(_at_2(_xCoordinates, _k), _j);
          let _x2 = _plusSign_2(_x1, _at_2(_at_2(_scaledRowData, _k), _j));
          let _y1 = _at_2(_yCoordinates, _i);
          let _y2 = _plusSign_2(_y1, _at_2(_rowHeights, _i));
          return _Rectangle_2([_x1, _y1], [_x2, _y2]);
        }, ["i", "j"]),
        _listRange_2(1n, _rowCount),
        _listRange_2(1n, _columnCount),
      ),
    );
  }, ["rowData"]),
], [
  ["parallelAxisPlot"],
  ["rowData"],
  "eyA6cm93RGF0YSB8CgkJbGV0IGNvbHVtbkRhdGEgPSByb3dEYXRhLnRyYW5zcG9zZTsKCQlsZXQgY29sdW1uTWluTWF4ID0gY29sdW1uRGF0YS5jb2xsZWN0KG1pbk1heC8xKTsKCQlsZXQgc2NhbGVkQ29sdW1uRGF0YSA9IGNvbHVtbkRhdGEud2l0aENvbGxlY3QoY29sdW1uTWluTWF4KSB7IDpjb2x1bW4gOm1pbk1heCB8CgkJCWNvbHVtbi5yZXNjYWxlKG1pbk1heCkKCQl9OwoJCWxldCB4Q29vcmRpbmF0ZXMgPSAoMC4wIC0tIDEuMC5nb2xkZW5SYXRpbykuZGlzY3JldGl6ZShjb2x1bW5EYXRhLnNpemUpOwoJCWxldCBncmV5ID0gUmdiQ29sb3VyKFswLjY1LCAwLjY1LCAwLjY1XSwgMS4wKTsKCQlsZXQgdmVydGljYWxMaW5lcyA9IEFubm90YXRlZEdlb21ldHJ5KAoJCQlHZW9tZXRyeUNvbGxlY3Rpb24oCgkJCQl4Q29vcmRpbmF0ZXMuY29sbGVjdCB7IDp4IHwKCQkJCQlMaW5lKFt4IDAuMDsgeCAxLjBdKQoJCQkJfQoJCQkpLAoJCQkoCgkJCQlzdHJva2VDb2xvdXI6IGdyZXkKCQkJKQoJCSk7CgkJbGV0IGhvcml6b250YWxMaW5lcyA9IHNjYWxlZENvbHVtbkRhdGEudHJhbnNwb3NlLmNvbGxlY3QgeyA6eUNvb3JkaW5hdGVzIHwKCQkJW3hDb29yZGluYXRlcywgeUNvb3JkaW5hdGVzXS50cmFuc3Bvc2UuTGluZQoJCX07CgkJWwoJCQl2ZXJ0aWNhbExpbmVzLAoJCQlob3Jpem9udGFsTGluZXMKCQldLkdlb21ldHJ5Q29sbGVjdGlvbgoJfQ==",
  sl.annotateFunction(function (_rowData) {
    /* Statements */
    let _columnData = _transpose_1(_rowData);
    let _columnMinMax = _collect_2(_columnData, _minMax_1);
    let _scaledColumnData = _withCollect_3(
      _columnData,
      _columnMinMax,
      sl.annotateFunction(function (_column, _minMax) {
        /* Statements */
        return _rescale_2(_column, _minMax);
      }, ["column", "minMax"]),
    );
    let _xCoordinates = _discretize_2(
      _hyphenMinusHyphenMinus_2(0.0, _goldenRatio_1(1.0)),
      _size_1(_columnData),
    );
    let _grey = _RgbColour_2([0.65, 0.65, 0.65], 1.0);
    let _verticalLines = _AnnotatedGeometry_2(
      _GeometryCollection_1(
        _collect_2(
          _xCoordinates,
          sl.annotateFunction(function (_x) {
            /* Statements */
            return _Line_1([[_x, 0.0], [_x, 1.0]]);
          }, ["x"]),
        ),
      ),
      _Record_1([["strokeColour", _grey]]),
    );
    let _horizontalLines = _collect_2(
      _transpose_1(_scaledColumnData),
      sl.annotateFunction(function (_yCoordinates) {
        /* Statements */
        return _Line_1(_transpose_1([_xCoordinates, _yCoordinates]));
      }, ["yCoordinates"]),
    );
    return _GeometryCollection_1([_verticalLines, _horizontalLines]);
  }, ["rowData"]),
], [
  ["radialAxisPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCVtzZWxmXS5yYWRpYWxBeGlzUGxvdAoJCX0gewoJCQlsZXQgcm93RGF0YSA9IHNlbGY7CgkJCWxldCBjb2x1bW5Db3VudCA9IHJvd0RhdGEuYW55T25lLnNpemU7CgkJCWxldCBkYXRhTWF4ID0gcm93RGF0YS5kZWVwTWF4OwoJCQlsZXQgcmFkaXVzID0gMTAwLjA7CgkJCWxldCBzY2FsZWRSb3dEYXRhID0gcm93RGF0YSAqIChyYWRpdXMgLyBkYXRhTWF4KTsKCQkJbGV0IHRoZXRhQ29vcmRpbmF0ZXMgPSAoMC4wIC0tIDIuMC5waSkuZGlzY3JldGl6ZShjb2x1bW5Db3VudCArIDFMKS5hbGxCdXRGaXJzdC5yZXZlcnNlICsgMC41LnBpOwoJCQlsZXQgZ3JleSA9IHsgOmcgfAoJCQkJQW5ub3RhdGVkR2VvbWV0cnkoCgkJCQkJR2VvbWV0cnlDb2xsZWN0aW9uKGcpLAoJCQkJCShzdHJva2VDb2xvdXI6IFJnYkNvbG91cihbMC42NSwgMC42NSwgMC42NV0sIDEuMCkpCgkJCQkpCgkJCX07CgkJCWxldCBheGlzTGluZXMgPSB0aGV0YUNvb3JkaW5hdGVzLmNvbGxlY3QgeyA6dGhldGEgfAoJCQkJTGluZSgKCQkJCQlbCgkJCQkJCVswLjAsIDAuMF0sCgkJCQkJCVtyYWRpdXMsIHRoZXRhXS5mcm9tUG9sYXJDb29yZGluYXRlcwoJCQkJCV0KCQkJCSkKCQkJfS5ncmV5OwoJCQlsZXQgY2lyY2xlTGluZXMgPSAoMC4wIC0tIHJhZGl1cykuZGlzY3JldGl6ZSg2TCkuY29sbGVjdCB7IDpyIHwKCQkJCUNpcmNsZShbMC4wLCAwLjBdLCByKQoJCQl9LmdyZXk7CgkJCWxldCBkYXRhTGluZXMgPSBzY2FsZWRSb3dEYXRhLmNvbGxlY3QgeyA6cmFkaWkgfAoJCQkJW3JhZGlpLCB0aGV0YUNvb3JkaW5hdGVzXS50cmFuc3Bvc2UuZnJvbVBvbGFyQ29vcmRpbmF0ZXMuY2xvc2VkTGluZQoJCQl9OwoJCQlbCgkJCQljaXJjbGVMaW5lcywKCQkJCWF4aXNMaW5lcywKCQkJCWRhdGFMaW5lcwoJCQldLkdlb21ldHJ5Q29sbGVjdGlvbgoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _radialAxisPlot_1([_self]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _rowData = _self;
        let _columnCount = _size_1(_anyOne_1(_rowData));
        let _dataMax = _deepMax_1(_rowData);
        let _radius = 100.0;
        let _scaledRowData = _asterisk_2(
          _rowData,
          _solidus_2(_radius, _dataMax),
        );
        let _thetaCoordinates = _plusSign_2(
          _reverse_1(
            _allButFirst_1(
              _discretize_2(
                _hyphenMinusHyphenMinus_2(0.0, _pi_1(2.0)),
                _plusSign_2(_columnCount, 1n),
              ),
            ),
          ),
          _pi_1(0.5),
        );
        let _grey_1 = sl.annotateFunction(function (_g) {
          /* Statements */
          return _AnnotatedGeometry_2(
            _GeometryCollection_1(_g),
            _Record_1([[
              "strokeColour",
              _RgbColour_2([0.65, 0.65, 0.65], 1.0),
            ]]),
          );
        }, ["g"]);
        sl.splArityCheck(_grey_1, 1, "Initializer: _grey_1");
        let _axisLines = _grey_1(
          _collect_2(
            _thetaCoordinates,
            sl.annotateFunction(function (_theta) {
              /* Statements */
              return _Line_1([
                [0.0, 0.0],
                _fromPolarCoordinates_1([_radius, _theta]),
              ]);
            }, ["theta"]),
          ),
        );
        let _circleLines = _grey_1(
          _collect_2(
            _discretize_2(_hyphenMinusHyphenMinus_2(0.0, _radius), 6n),
            sl.annotateFunction(function (_r) {
              /* Statements */
              return _Circle_2([0.0, 0.0], _r);
            }, ["r"]),
          ),
        );
        let _dataLines = _collect_2(
          _scaledRowData,
          sl.annotateFunction(function (_radii) {
            /* Statements */
            return _closedLine_1(
              _fromPolarCoordinates_1(
                _transpose_1([_radii, _thetaCoordinates]),
              ),
            );
          }, ["radii"]),
        );
        return _GeometryCollection_1([_circleLines, _axisLines, _dataLines]);
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Plot", [[
  ["barChart"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJc2VsZi5yYW5rLmNhc2VPZigKCQkJWwoJCQkJMUwgLT4geyBbc2VsZl0uYmFyQ2hhcnQob3B0aW9ucykgfSwKCQkJCTJMIC0+IHsKCQkJCQlzZWxmLmRlZXBDb2xsZWN0IHsgOmVhY2ggfAoJCQkJCQlbMS4wLCBlYWNoXQoJCQkJCX0ucmVjdGFuZ2xlQ2hhcnQob3B0aW9ucykKCQkJCX0KCQkJXQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    return _caseOf_2(_rank_1(_self), [
      _hyphenMinusGreaterThanSign_2(
        1n,
        sl.annotateFunction(function () {
          /* Statements */
          return _barChart_2([_self], _options);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        2n,
        sl.annotateFunction(function () {
          /* Statements */
          return _rectangleChart_2(
            _deepCollect_2(
              _self,
              sl.annotateFunction(function (_each) {
                /* Statements */
                return [1.0, _each];
              }, ["each"]),
            ),
            _options,
          );
        }, []),
      ),
    ]);
  }, ["self", "options"]),
], [
  ["barChart"],
  ["self"],
  "eyA6c2VsZiB8CgkJYmFyQ2hhcnQoc2VsZiwgKGNvbG91ckNoYXJ0OiBmYWxzZSkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _barChart_2(_self, _Record_1([["colourChart", false]]));
  }, ["self"]),
], [
  ["bubbleChart"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5idWJibGVDaGFydCgKCQkJUmVjb3JkKCkKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _bubbleChart_2(_self, _Record_0());
  }, ["self"]),
], [
  ["bubbleChart"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJc2VsZi5yYW5rLmNhc2VPZigKCQkJWwoJCQkJMkwgLT4geyBbc2VsZl0udW5jaGVja2VkQnViYmxlQ2hhcnQob3B0aW9ucykgfSwKCQkJCTNMIC0+IHsgc2VsZi51bmNoZWNrZWRCdWJibGVDaGFydChvcHRpb25zKSB9CgkJCV0KCQkpCgl9",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    return _caseOf_2(_rank_1(_self), [
      _hyphenMinusGreaterThanSign_2(
        2n,
        sl.annotateFunction(function () {
          /* Statements */
          return _uncheckedBubbleChart_2([_self], _options);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        3n,
        sl.annotateFunction(function () {
          /* Statements */
          return _uncheckedBubbleChart_2(_self, _options);
        }, []),
      ),
    ]);
  }, ["self", "options"]),
], [
  ["pieChart"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQlbZWFjaCwgMUxdCgkJfS5zZWN0b3JDaGFydAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sectorChart_1(
      _collect_2(
        _self,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return [_each, 1n];
        }, ["each"]),
      ),
    );
  }, ["self"]),
], [
  ["rectangleChart"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJc2VsZi5yYW5rLmNhc2VPZigKCQkJWwoJCQkJMkwgLT4geyBbc2VsZl0udW5jaGVja2VkUmVjdGFuZ2xlQ2hhcnQob3B0aW9ucykgfSwKCQkJCTNMIC0+IHsgc2VsZi51bmNoZWNrZWRSZWN0YW5nbGVDaGFydChvcHRpb25zKSB9CgkJCV0KCQkpCgl9",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    return _caseOf_2(_rank_1(_self), [
      _hyphenMinusGreaterThanSign_2(
        2n,
        sl.annotateFunction(function () {
          /* Statements */
          return _uncheckedRectangleChart_2([_self], _options);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        3n,
        sl.annotateFunction(function () {
          /* Statements */
          return _uncheckedRectangleChart_2(_self, _options);
        }, []),
      ),
    ]);
  }, ["self", "options"]),
], [
  ["rectangleChart"],
  ["self"],
  "eyA6c2VsZiB8CgkJcmVjdGFuZ2xlQ2hhcnQoCgkJCXNlbGYsCgkJCShjb2xvdXJDaGFydDogZmFsc2UpCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _rectangleChart_2(_self, _Record_1([["colourChart", false]]));
  }, ["self"]),
], [
  ["sectorChart"],
  ["dataSet"],
  "eyA6ZGF0YVNldCB8CgkJbGV0IGNoYXJ0UmFkaXVzID0gMTAwLjA7CgkJbGV0IGsgPSBkYXRhU2V0LnNpemU7CgkJbGV0IFt4RGF0YSwgeURhdGFdID0gZGF0YVNldC5yZXZlcnNlLnRyYW5zcG9zZTsKCQlsZXQgdGhldGEgPSB4RGF0YS5mb2xkTGlzdCgwLjAsICspICogKDIuMC5waSAvIHhEYXRhLnN1bSkgKyAxLjAucGk7CgkJbGV0IHJhZGl1cyA9IHlEYXRhICogKGNoYXJ0UmFkaXVzIC8geURhdGEubWF4KTsKCQlsZXQgY29sb3VyR3JhZGllbnQgPSAnTWF0aGVtYXRpY2EnLm5hbWVkQ29sb3VyR3JhZGllbnQoJ1JhaW5ib3cnKTsKCQlsZXQgY29sb3VyTGlzdCA9IGNvbG91ckdyYWRpZW50LnJlc2FtcGxlKGspLmNvbG91ckxpc3Q7IC8qIC5pblNodWZmbGUoMikgKi8KCQkxTC50b0NvbGxlY3QoaykgeyA6aSB8CgkJCUFubm90YXRlZEdlb21ldHJ5KAoJCQkJQW5udWx1c1NlY3RvcigKCQkJCQlbMC4wLCAwLjBdLAoJCQkJCVswLjAsIHJhZGl1c1tpXV0sCgkJCQkJW3RoZXRhW2ldLCB0aGV0YVtpICsgMUxdXQoJCQkJKSwKCQkJCSgKCQkJCQlmaWxsQ29sb3VyOiBSZ2JDb2xvdXIoCgkJCQkJCWNvbG91ckxpc3RbaV0sCgkJCQkJCTEuMAoJCQkJCSkKCQkJCSkKCQkJKQoJCX0uR2VvbWV0cnlDb2xsZWN0aW9uCgl9",
  sl.annotateFunction(function (_dataSet) {
    /* Statements */
    let _chartRadius = 100.0;
    let _k = _size_1(_dataSet);
    let __SplVar43 = _assertIsOfSize_2(_transpose_1(_reverse_1(_dataSet)), 2n);
    let _xData = _at_2(__SplVar43, 1n);
    let _yData = _at_2(__SplVar43, 2n);
    let _theta = _plusSign_2(
      _asterisk_2(
        _foldList_3(_xData, 0.0, _plusSign_2),
        _solidus_2(_pi_1(2.0), _sum_1(_xData)),
      ),
      _pi_1(1.0),
    );
    let _radius = _asterisk_2(_yData, _solidus_2(_chartRadius, _max_1(_yData)));
    let _colourGradient = _namedColourGradient_2("Mathematica", "Rainbow");
    let _colourList = _colourList_1(_resample_2(_colourGradient, _k));
    return _GeometryCollection_1(
      _toCollect_3(
        1n,
        _k,
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _AnnotatedGeometry_2(
            _AnnulusSector_3([0.0, 0.0], [0.0, _at_2(_radius, _i)], [
              _at_2(_theta, _i),
              _at_2(_theta, _plusSign_2(_i, 1n)),
            ]),
            _Record_1([[
              "fillColour",
              _RgbColour_2(_at_2(_colourList, _i), 1.0),
            ]]),
          );
        }, ["i"]),
      ),
    );
  }, ["dataSet"]),
], [
  ["squareChart"],
  ["self", "shape"],
  "eyA6c2VsZiA6c2hhcGUgfAoJCWxldCB0b3RhbCA9IHNoYXBlLnByb2R1Y3Q7CgkJbGV0IFtyb3dDb3VudCwgX10gPSBzaGFwZTsKCQlsZXQgcm91bmRlZERhdGEgPSB0b3RhbC5yb3VuZGVkUGVyY2VudGFnZUFsbG9jYXRpb24oc2VsZiwgMSk7CgkJbGV0IHJvd0RhdGEgPSByb3VuZGVkRGF0YS53aXRoSW5kZXhDb2xsZWN0IHsgOmsgOmkgfAoJCQlMaXN0KGssIGkpCgkJfS5jYXRlbmF0ZS5yZXNoYXBlKHNoYXBlKTsKCQkyTC50b0J5RG8ocm93Q291bnQsIDJMKSB7IDppIHwKCQkJcm93RGF0YVtpXS5yZXZlcnNlIQoJCX07CgkJcm93RGF0YS5yZXZlcnNlLmNvbG91ck1hdHJpeFBsb3QKCX0=",
  sl.annotateFunction(function (_self, _shape) {
    /* Statements */
    let _total = _product_1(_shape);
    let __SplVar44 = _assertIsOfSize_2(_shape, 2n);
    let _rowCount = _at_2(__SplVar44, 1n);
    let __SplUnused49 = _at_2(__SplVar44, 2n);
    let _roundedData = _roundedPercentageAllocation_3(_total, _self, 1n);
    let _rowData = _reshape_2(
      _catenate_1(
        _withIndexCollect_2(
          _roundedData,
          sl.annotateFunction(function (_k, _i) {
            /* Statements */
            return _List_2(_k, _i);
          }, ["k", "i"]),
        ),
      ),
      _shape,
    );
    _toByDo_4(
      2n,
      _rowCount,
      2n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _reverseInPlace_1(_at_2(_rowData, _i));
      }, ["i"]),
    );
    return _colourMatrixPlot_1(_reverse_1(_rowData));
  }, ["self", "shape"]),
], [
  ["squareChart"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zcXVhcmVDaGFydChbMTBMLCAxMExdKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _squareChart_2(_self, [10n, 10n]);
  }, ["self"]),
], [
  ["uncheckedBubbleChart"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJbGV0IGsgPSBzZWxmLnNpemU7CgkJbGV0IGNvbG91ckdyYWRpZW50ID0gJ01hdGhlbWF0aWNhJy5uYW1lZENvbG91ckdyYWRpZW50KCdSYWluYm93Jyk7CgkJbGV0IGNvbG91ckxpc3QgPSAoayA9IDFMKS5pZiB7IG5pbCB9IHsgY29sb3VyR3JhZGllbnQucmVzYW1wbGUoaykuY29sb3VyTGlzdCB9OwoJCWxldCB6U2NhbGFyID0gb3B0aW9ucy5hdElmQWJzZW50KCd6U2NhbGFyJykgewoJCQlsZXQgeHl6ID0gc2VsZi5jYXRlbmF0ZTsKCQkJbGV0IHh5UmFuZ2UgPSB4eXouY29sbGVjdChhbGxCdXRMYXN0LzEpLmNhdGVuYXRlLnJhbmdlOwoJCQlsZXQgek1heCA9IHh5ei5jb2xsZWN0KGxhc3QvMSkubWF4OwoJCQkoeHlSYW5nZSAvIHpNYXgpIC8gMTIuMAoJCX07CgkJc2VsZi53aXRoSW5kZXhDb2xsZWN0IHsgOmQgOmkgfAoJCQlkLmNvbGxlY3QgeyA6cCB8CgkJCQlsZXQgW3gsIHksIHpdID0gcDsKCQkJCWxldCBjID0gQ2lyY2xlKFt4LCB5XSwgeiAqIHpTY2FsYXIpOwoJCQkJY29sb3VyTGlzdC5pZk5pbCB7CgkJCQkJYwoJCQkJfSB7CgkJCQkJQW5ub3RhdGVkR2VvbWV0cnkoCgkJCQkJCWMsCgkJCQkJCSgKCQkJCQkJCWZpbGxDb2xvdXI6IFJnYkNvbG91cigKCQkJCQkJCQljb2xvdXJMaXN0LmF0V3JhcChpKSwKCQkJCQkJCQkxLjAKCQkJCQkJCSkKCQkJCQkJKQoJCQkJCSkKCQkJCX0KCQkJfQoJCX0uR2VvbWV0cnlDb2xsZWN0aW9uCgl9",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    let _k = _size_1(_self);
    let _colourGradient = _namedColourGradient_2("Mathematica", "Rainbow");
    let _colourList = _if_3(
      _equalsSign_2(_k, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _colourList_1(_resample_2(_colourGradient, _k));
      }, []),
    );
    let _zScalar = _atIfAbsent_3(
      _options,
      "zScalar",
      sl.annotateFunction(function () {
        /* Statements */
        let _xyz = _catenate_1(_self);
        let _xyRange = _range_1(_catenate_1(_collect_2(_xyz, _allButLast_1)));
        let _zMax = _max_1(_collect_2(_xyz, _last_1));
        return _solidus_2(_solidus_2(_xyRange, _zMax), 12.0);
      }, []),
    );
    return _GeometryCollection_1(
      _withIndexCollect_2(
        _self,
        sl.annotateFunction(function (_d, _i) {
          /* Statements */
          return _collect_2(
            _d,
            sl.annotateFunction(function (_p) {
              /* Statements */
              let __SplVar45 = _assertIsOfSize_2(_p, 3n);
              let _x = _at_2(__SplVar45, 1n);
              let _y = _at_2(__SplVar45, 2n);
              let _z = _at_2(__SplVar45, 3n);
              let _c = _Circle_2([_x, _y], _asterisk_2(_z, _zScalar));
              return _ifNil_3(
                _colourList,
                sl.annotateFunction(function () {
                  /* Statements */
                  return _c;
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _AnnotatedGeometry_2(
                    _c,
                    _Record_1([[
                      "fillColour",
                      _RgbColour_2(_atWrap_2(_colourList, _i), 1.0),
                    ]]),
                  );
                }, []),
              );
            }, ["p"]),
          );
        }, ["d", "i"]),
      ),
    );
  }, ["self", "options"]),
], [
  ["uncheckedRectangleChart"],
  ["dataSetList", "options"],
  "eyA6ZGF0YVNldExpc3QgOm9wdGlvbnMgfAoJCWxldCBoID0gMTAwLjA7CgkJbGV0IHcgPSAxMDAuMC5nb2xkZW5SYXRpbzsKCQlsZXQgZGF0YVNldCA9IGRhdGFTZXRMaXN0LmNhdGVuYXRlOwoJCWxldCBrID0gZGF0YVNldC5zaXplOwoJCWxldCBbeERhdGEsIHlEYXRhXSA9IGRhdGFTZXQudHJhbnNwb3NlOwoJCWxldCB4ID0geERhdGEuZm9sZExpc3QoMC4wLCArKSAqICh3IC8geERhdGEuc3VtKTsKCQlsZXQgeSA9IHlEYXRhICogKGggLyB5RGF0YS5tYXgpOwoJCWxldCBjb2xvdXJMaXN0ID0gKGRhdGFTZXRMaXN0LnNpemUgPiAxTCB8IHsgb3B0aW9ucy5hdCgnY29sb3VyQ2hhcnQnKSB9KS5pZiB7CgkJCWxldCBjb2xvdXJMaXN0U2l6ZSA9IGRhdGFTZXRMaXN0LmNvbGxlY3Qoc2l6ZS8xKS5tYXg7CgkJCWxldCBjb2xvdXJHcmFkaWVudCA9ICdNYXRoZW1hdGljYScubmFtZWRDb2xvdXJHcmFkaWVudCgnUmFpbmJvdycpOwoJCQljb2xvdXJHcmFkaWVudC5yZXNhbXBsZShjb2xvdXJMaXN0U2l6ZSkuY29sb3VyTGlzdAoJCX0gewoJCQluaWwKCQl9OwoJCTFMLnRvQ29sbGVjdChrKSB7IDppIHwKCQkJbGV0IFt5MSwgeTJdID0gWzAuMCwgeVtpXV0uc29ydDsKCQkJbGV0IHIgPSBSZWN0YW5nbGUoW3hbaV0sIHkxXSwgW3hbaSArIDFMXSwgeTJdKTsKCQkJY29sb3VyTGlzdC5pZk5pbCB7CgkJCQlyCgkJCX0gewoJCQkJQW5ub3RhdGVkR2VvbWV0cnkoCgkJCQkJciwKCQkJCQkoCgkJCQkJCWZpbGxDb2xvdXI6IFJnYkNvbG91cigKCQkJCQkJCWNvbG91ckxpc3QuYXRXcmFwKGkpLAoJCQkJCQkJMS4wCgkJCQkJCSkKCQkJCQkpCgkJCQkpCgkJCX0KCQl9Lkdlb21ldHJ5Q29sbGVjdGlvbgoJfQ==",
  sl.annotateFunction(function (_dataSetList, _options) {
    /* Statements */
    let _h = 100.0;
    let _w = _goldenRatio_1(100.0);
    let _dataSet = _catenate_1(_dataSetList);
    let _k = _size_1(_dataSet);
    let __SplVar46 = _assertIsOfSize_2(_transpose_1(_dataSet), 2n);
    let _xData = _at_2(__SplVar46, 1n);
    let _yData = _at_2(__SplVar46, 2n);
    let _x = _asterisk_2(
      _foldList_3(_xData, 0.0, _plusSign_2),
      _solidus_2(_w, _sum_1(_xData)),
    );
    let _y = _asterisk_2(_yData, _solidus_2(_h, _max_1(_yData)));
    let _colourList = _if_3(
      _verticalLine_2(
        _greaterThanSign_2(_size_1(_dataSetList), 1n),
        sl.annotateFunction(function () {
          /* Statements */
          return _at_2(_options, "colourChart");
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        let _colourListSize = _max_1(_collect_2(_dataSetList, _size_1));
        let _colourGradient = _namedColourGradient_2("Mathematica", "Rainbow");
        return _colourList_1(_resample_2(_colourGradient, _colourListSize));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
    );
    return _GeometryCollection_1(
      _toCollect_3(
        1n,
        _k,
        sl.annotateFunction(function (_i) {
          /* Statements */
          let __SplVar47 = _assertIsOfSize_2(_sort_1([0.0, _at_2(_y, _i)]), 2n);
          let _y1 = _at_2(__SplVar47, 1n);
          let _y2 = _at_2(__SplVar47, 2n);
          let _r = _Rectangle_2([_at_2(_x, _i), _y1], [
            _at_2(_x, _plusSign_2(_i, 1n)),
            _y2,
          ]);
          return _ifNil_3(
            _colourList,
            sl.annotateFunction(function () {
              /* Statements */
              return _r;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _AnnotatedGeometry_2(
                _r,
                _Record_1([[
                  "fillColour",
                  _RgbColour_2(_atWrap_2(_colourList, _i), 1.0),
                ]]),
              );
            }, []),
          );
        }, ["i"]),
      ),
    );
  }, ["dataSetList", "options"]),
]]);
_declareMethodList_3(["List"], "Plot", [[
  ["colourBarChart"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCWJhckNoYXJ0KHNlbGYsIChjb2xvdXJDaGFydDogdHJ1ZSkpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ2NvbG91ckJhckNoYXJ0JykKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _barChart_2(_self, _Record_1([["colourChart", true]]));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "colourBarChart");
      }, []),
    );
  }, ["self"]),
], [
  ["colourMatrixPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGNvbG91ckdyYWRpZW50ID0gJ01hdGhlbWF0aWNhJy5uYW1lZENvbG91ckdyYWRpZW50KCdSYWluYm93Jyk7CgkJbGV0IGNvbG91ckZ1bmN0aW9uLzEgPSBjb2xvdXJHcmFkaWVudC51bmFyeUZ1bmN0aW9uOwoJCXNlbGYucmVzY2FsZS5kZWVwQ29sbGVjdChjb2xvdXJGdW5jdGlvbi8xKS5Db2xvdXJHcmlkCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _colourGradient = _namedColourGradient_2("Mathematica", "Rainbow");
    let _colourFunction_1 = _unaryFunction_1(_colourGradient);
    sl.splArityCheck(_colourFunction_1, 1, "Initializer: _colourFunction_1");
    return _ColourGrid_1(_deepCollect_2(_rescale_1(_self), _colourFunction_1));
  }, ["self"]),
], [
  ["colourRectangleChart"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc01hdHJpeC5pZiB7CgkJCXJlY3RhbmdsZUNoYXJ0KAoJCQkJc2VsZiwKCQkJCShjb2xvdXJDaGFydDogdHJ1ZSkKCQkJKQoJCX0gewoJCQlzZWxmLmVycm9yKCdjb2xvdXJSZWN0YW5nbGVDaGFydCcpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isMatrix_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _rectangleChart_2(_self, _Record_1([["colourChart", true]]));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "colourRectangleChart");
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Multiset"], "Plot", [[
  ["dotPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGUgPSBzZWxmLnNvcnRlZEVsZW1lbnRzOwoJCWxldCBrID0gZS5zaXplOwoJCWUuY29sbGVjdCB7IDpwIHwKCQkJbGV0IHggPSBwLmtleTsKCQkJMUwudG9Db2xsZWN0KHAudmFsdWUpIHsgOnkgfAoJCQkJRGlzayhbeCwgeV0sIDAuMTUpCgkJCX0KCQl9LkxpbmVEcmF3aW5nCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _e = _sortedElements_1(_self);
    let _k = _size_1(_e);
    return _LineDrawing_1(_collect_2(
      _e,
      sl.annotateFunction(function (_p) {
        /* Statements */
        let _x = _key_1(_p);
        return _toCollect_3(
          1n,
          _value_1(_p),
          sl.annotateFunction(function (_y) {
            /* Statements */
            return _Disk_2([_x, _y], 0.15);
          }, ["y"]),
        );
      }, ["p"]),
    ));
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Plot", [[
  ["dotPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJTXVsdGlzZXQoc2VsZiwgPT0pLmRvdFBsb3QKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _dotPlot_1(_Multiset_2(_self, _equalsSignEqualsSign_2));
  }, ["self"]),
]]);
