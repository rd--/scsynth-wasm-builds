sl.addType(
  false,
  "OrnsteinUhlenbeckProcess",
  "OrnsteinUhlenbeckProcess",
  ["@Object"],
  ["mu", "sigma", "theta", "x0"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "OrnsteinUhlenbeckProcess",
);

sl.addMethodToExistingType(
  "OrnsteinUhlenbeckProcess",
  "OrnsteinUhlenbeckProcess",
  "randomFunction",
  ["self", "r", "t", "n"],
  sl.annotateFunction(function (_self, _r, _t, _n) {
    /* Statements */
    let _a_2 = sl.annotateFunction(function (_y, _t) {
      /* Statements */
      return _asterisk_2(_theta_1(_self), _hyphenMinus_2(_mu_1(_self), _y));
    }, ["y", "t"]);
    sl.splArityCheck(_a_2, 2, "Initializer: _a_2");
    let _b_2 = sl.annotateFunction(function (_y, _t) {
      /* Statements */
      return _sigma_1(_self);
    }, ["y", "t"]);
    sl.splArityCheck(_b_2, 2, "Initializer: _b_2");
    return _TemporalData_1(_exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _x0 = _x0_1(_self);
        _ifNil_2(
          _x0,
          sl.annotateFunction(function () {
            /* Statements */
            return _x0 = _normalDistribution_3(
              _r,
              _mu_1(_self),
              _solidus_2(
                _sigma_1(_self),
                _sqrt_1(_asterisk_2(2n, _theta_1(_self))),
              ),
            );
          }, []),
        );
        return _transpose_1(_eulerMaruyamaMethod_5(_r, _a_2, _b_2, _t, _x0));
      }, []),
      _n,
    ));
  }, ["self", "r", "t", "n"]),
  "{ :self :r :t :n |\n\t\tlet a = { :y :t |\n\t\t\tself.theta * (self.mu - y)\n\t\t};\n\t\tlet b = { :y :t |\n\t\t\tself.sigma\n\t\t};\n\t\tTemporalData(\n\t\t\t{\n\t\t\t\tlet x0 = self.x0;\n\t\t\t\tx0.ifNil {\n\t\t\t\t\tx0 := r.normalDistribution(self.mu, self.sigma / (2 * self.theta).sqrt)\n\t\t\t\t};\n\t\t\t\tr.eulerMaruyamaMethod(a/2, b/2, t, x0).transpose\n\t\t\t} ! n\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "OrnsteinUhlenbeckProcess",
  "OrnsteinUhlenbeckProcess",
  ["mu", "sigma", "theta"],
  sl.annotateFunction(function (_mu, _sigma, _theta) {
    /* Statements */
    return _initializeSlots_5(
      _newOrnsteinUhlenbeckProcess_0(),
      _mu,
      _sigma,
      _theta,
      null,
    );
  }, ["mu", "sigma", "theta"]),
  "{ :mu :sigma :theta |\n\t\tnewOrnsteinUhlenbeckProcess().initializeSlots(mu, sigma, theta, nil)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "OrnsteinUhlenbeckProcess",
  "OrnsteinUhlenbeckProcess",
  ["mu", "sigma", "theta", "x0"],
  sl.annotateFunction(function (_mu, _sigma, _theta, _x0) {
    /* Statements */
    return _initializeSlots_5(
      _newOrnsteinUhlenbeckProcess_0(),
      _mu,
      _sigma,
      _theta,
      _x0,
    );
  }, ["mu", "sigma", "theta", "x0"]),
  "{ :mu :sigma :theta :x0 |\n\t\tnewOrnsteinUhlenbeckProcess().initializeSlots(mu, sigma, theta, x0)\n\t}",
);
