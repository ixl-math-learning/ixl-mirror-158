/*!
 * splash - version 3.6.8 
 * This is the Splash Screen for Azerion
 *
 * Azerion
 * Build at 01-11-2019
 */

var __extends = (this && this.__extends) || (function () {
    var extendStatics = Object.setPrototypeOf ||
        ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
        function (d, b) { for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p]; };
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Fabrique;
(function (Fabrique) {
    var SplashScreenBackgrounds;
    (function (SplashScreenBackgrounds) {
        var Admeen = (function (_super) {
            __extends(Admeen, _super);
            function Admeen(game, scaleFactor) {
                var _this = _super.call(this, game, null, 'splash-background') || this;
                _this.back = _this.game.make.graphics(0, 0);
                _this.add(_this.back);
                _this.resize(scaleFactor);
                return _this;
            }
            Admeen.prototype.resize = function (scaleFactor) {
                var width = (this.game.width < 1) ? 1 : this.game.width, height = (this.game.height < 1) ? 1 : this.game.height;
                this.back.clear()
                    .beginFill(0x4267B2)
                    .drawRect(0, 0, width, height);
            };
            Admeen.prototype.destroy = function (destroyChildren) {
                _super.prototype.destroy.call(this, destroyChildren);
                this.back.destroy(true);
                this.back = null;
            };
            return Admeen;
        }(Phaser.Group));
        SplashScreenBackgrounds.Admeen = Admeen;
    })(SplashScreenBackgrounds = Fabrique.SplashScreenBackgrounds || (Fabrique.SplashScreenBackgrounds = {}));
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var SplashScreenBackgrounds;
    (function (SplashScreenBackgrounds) {
        var Bild = (function (_super) {
            __extends(Bild, _super);
            function Bild(game, scaleFactor) {
                var _this = _super.call(this, game, null, 'splash-background') || this;
                _this.back = _this.game.make.graphics(0, 0);
                _this.add(_this.back);
                _this.resize(scaleFactor);
                return _this;
            }
            Bild.prototype.resize = function (scaleFactor) {
                this.back.clear()
                    .beginFill(0xde0000)
                    .drawRect(0, 0, this.game.width, this.game.height);
            };
            Bild.prototype.update = function () {
            };
            Bild.prototype.destroy = function (destroyChildren) {
                _super.prototype.destroy.call(this, destroyChildren);
                this.back.destroy(true);
                this.back = null;
            };
            return Bild;
        }(Phaser.Group));
        SplashScreenBackgrounds.Bild = Bild;
    })(SplashScreenBackgrounds = Fabrique.SplashScreenBackgrounds || (Fabrique.SplashScreenBackgrounds = {}));
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var SplashScreenBackgrounds;
    (function (SplashScreenBackgrounds) {
        var FunnyGames = (function (_super) {
            __extends(FunnyGames, _super);
            function FunnyGames(game, scaleFactor) {
                var _this = _super.call(this, game, null, 'splash-background') || this;
                _this.triangles = [];
                _this.triangleSizes = [350, 650, 950, 1250];
                _this.back = _this.game.make.graphics(0, 0);
                _this.t = _this.game.make.graphics(0, 0);
                _this.gradientBitmap = _this.game.make.bitmapData(1, 1);
                _this.gradient = _this.game.make.sprite(0, 0, _this.gradientBitmap);
                _this.add(_this.back);
                _this.add(_this.t);
                _this.add(_this.gradient);
                _this.resize(scaleFactor);
                return _this;
            }
            FunnyGames.prototype.resize = function (scaleFactor) {
                var _this = this;
                var width = (this.game.width < 1) ? 1 : this.game.width, height = (this.game.height < 1) ? 1 : this.game.height;
                this.back.clear()
                    .beginFill(0x33b0ff)
                    .drawRect(0, 0, width, height);
                this.updateTrinagles(scaleFactor);
                this.t.x = width / 2;
                this.t.y = height / 2;
                this.t.clear();
                this.t.lineStyle(80 * scaleFactor, 0xffffff, 0.3);
                this.triangles.forEach(function (triangle) {
                    _this.t.drawPolygon(triangle);
                });
                this.t.angle = 30;
                this.gradientBitmap.resize(width, height);
                var grd = this.gradientBitmap.context.createLinearGradient(0, 0, 0, height - 200);
                grd.addColorStop(0, "rgba(51, 176, 255, 0)");
                grd.addColorStop(1, "rgba(51, 176, 255, 1)");
                this.gradientBitmap.context.fillStyle = grd;
                this.gradientBitmap.context.clearRect(0, 0, width, height);
                this.gradientBitmap.context.fillRect(0, 0, width, height);
            };
            FunnyGames.prototype.updateTrinagles = function (scaleFactor) {
                var _this = this;
                var center = new Phaser.Point(this.game.width / 2, this.game.height / 2);
                this.triangles = [];
                this.triangleSizes.forEach(function (radius, i) {
                    radius *= scaleFactor;
                    _this.triangles.push(new Phaser.Polygon([
                        new Phaser.Point(radius * Math.cos(0), radius * Math.sin(0)),
                        new Phaser.Point(radius * Math.cos((1. / 3) * (2 * Math.PI)), radius * Math.sin((1. / 3) * (2 * Math.PI))),
                        new Phaser.Point(radius * Math.cos((2. / 3) * (2 * Math.PI)), radius * Math.sin((2. / 3) * (2 * Math.PI))),
                        new Phaser.Point(radius * Math.cos(0), radius * Math.sin(0)),
                    ]));
                });
            };
            FunnyGames.prototype.update = function () {
                this.t.angle += 0.3;
            };
            FunnyGames.prototype.destroy = function (destroyChildren) {
                _super.prototype.destroy.call(this, destroyChildren);
                this.back.destroy(true);
                this.gradientBitmap.destroy();
                this.gradient.destroy(true);
                this.t.destroy(true);
                this.back = null;
                this.gradientBitmap = null;
                this.gradient = null;
                this.t = null;
                this.triangles = null;
                this.triangleSizes = null;
            };
            return FunnyGames;
        }(Phaser.Group));
        SplashScreenBackgrounds.FunnyGames = FunnyGames;
    })(SplashScreenBackgrounds = Fabrique.SplashScreenBackgrounds || (Fabrique.SplashScreenBackgrounds = {}));
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var SplashScreenBackgrounds;
    (function (SplashScreenBackgrounds) {
        var GameCell = (function (_super) {
            __extends(GameCell, _super);
            function GameCell(game, scaleFactor) {
                var _this = _super.call(this, game, null, 'splash-background') || this;
                _this.gradientBitmap = _this.game.make.bitmapData(1, 1);
                _this.gradient = _this.game.make.sprite(0, 0, _this.gradientBitmap);
                _this.add(_this.gradient);
                _this.resize(scaleFactor);
                return _this;
            }
            GameCell.prototype.resize = function (scaleFactor) {
                var width = (this.game.width < 1) ? 1 : this.game.width, height = (this.game.height < 1) ? 1 : this.game.height;
                this.gradientBitmap.resize(width, height);
                this.gradientBitmap.context.clearRect(0, 0, width, height);
                var grd = this.gradientBitmap.context.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, height / 2);
                grd.addColorStop(0, 'rgb(0, 38, 84)');
                grd.addColorStop(1, 'rgb(96, 3, 190)');
                this.gradientBitmap.context.fillStyle = grd;
                this.gradientBitmap.context.fillRect(0, 0, width, height);
            };
            GameCell.prototype.update = function () {
            };
            GameCell.prototype.destroy = function (destroyChildren) {
                _super.prototype.destroy.call(this, destroyChildren);
                this.gradientBitmap.destroy();
                this.gradient.destroy(true);
                this.gradientBitmap = null;
                this.gradient = null;
            };
            return GameCell;
        }(Phaser.Group));
        SplashScreenBackgrounds.GameCell = GameCell;
    })(SplashScreenBackgrounds = Fabrique.SplashScreenBackgrounds || (Fabrique.SplashScreenBackgrounds = {}));
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var SplashScreenBackgrounds;
    (function (SplashScreenBackgrounds) {
        var Kizi = (function (_super) {
            __extends(Kizi, _super);
            function Kizi(game, scaleFactor) {
                var _this = _super.call(this, game, null, 'splash-background') || this;
                _this.back = _this.game.make.graphics(0, 0);
                _this.gradientBitmap = _this.game.make.bitmapData(1, 1);
                _this.gradient = _this.game.make.sprite(0, 0, _this.gradientBitmap);
                _this.add(_this.back);
                _this.add(_this.gradient);
                _this.resize(scaleFactor);
                return _this;
            }
            Kizi.prototype.resize = function (scaleFactor) {
                var width = (this.game.width < 1) ? 1 : this.game.width, height = (this.game.height < 1) ? 1 : this.game.height;
                this.back.clear()
                    .beginFill(0x0a1f38)
                    .drawRect(0, 0, width, height);
                this.gradientBitmap.resize(width, height);
                this.gradientBitmap.context.clearRect(0, 0, width, height);
                var grd = this.gradientBitmap.context.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, height / 2);
                grd.addColorStop(0, "rgb(17, 60, 117)");
                grd.addColorStop(1, "rgb(10, 31, 56)");
                this.gradientBitmap.context.fillStyle = grd;
                this.gradientBitmap.context.fillRect(0, 0, width, height);
            };
            Kizi.prototype.update = function () {
            };
            Kizi.prototype.destroy = function (destroyChildren) {
                _super.prototype.destroy.call(this, destroyChildren);
                this.back.destroy(true);
                this.gradientBitmap.destroy();
                this.gradient.destroy(true);
                this.back = null;
                this.gradientBitmap = null;
                this.gradient = null;
            };
            return Kizi;
        }(Phaser.Group));
        SplashScreenBackgrounds.Kizi = Kizi;
    })(SplashScreenBackgrounds = Fabrique.SplashScreenBackgrounds || (Fabrique.SplashScreenBackgrounds = {}));
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var SplashScreenBackgrounds;
    (function (SplashScreenBackgrounds) {
        var PlayCell = (function (_super) {
            __extends(PlayCell, _super);
            function PlayCell(game, scaleFactor) {
                var _this = _super.call(this, game, null, 'splash-background') || this;
                _this.back = _this.game.make.graphics(0, 0);
                _this.gradientBitmap = _this.game.make.bitmapData(1, 1);
                _this.gradient = _this.game.make.sprite(0, 0, _this.gradientBitmap);
                _this.add(_this.back);
                _this.add(_this.gradient);
                _this.resize(scaleFactor);
                return _this;
            }
            PlayCell.prototype.resize = function (scaleFactor) {
                var width = (this.game.width < 1) ? 1 : this.game.width, height = (this.game.height < 1) ? 1 : this.game.height;
                this.back.clear()
                    .beginFill(0x52a1e1)
                    .drawRect(0, 0, width, height);
                this.gradientBitmap.resize(width, height);
                this.gradientBitmap.context.clearRect(0, 0, width, height);
                var grd = this.gradientBitmap.context.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, height * 1.5);
                grd.addColorStop(0, 'rgba(244, 250, 252, 1)');
                grd.addColorStop(1, 'rgba(244, 250, 252, 0)');
                this.gradientBitmap.context.fillStyle = grd;
                this.gradientBitmap.context.fillRect(0, 0, width, height);
            };
            PlayCell.prototype.destroy = function (destroyChildren) {
                _super.prototype.destroy.call(this, destroyChildren);
                this.back.destroy(true);
                this.gradientBitmap.destroy();
                this.gradient.destroy(true);
                this.back = null;
                this.gradientBitmap = null;
                this.gradient = null;
            };
            return PlayCell;
        }(Phaser.Group));
        SplashScreenBackgrounds.PlayCell = PlayCell;
    })(SplashScreenBackgrounds = Fabrique.SplashScreenBackgrounds || (Fabrique.SplashScreenBackgrounds = {}));
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var SplashScreenBackgrounds;
    (function (SplashScreenBackgrounds) {
        var Spele = (function (_super) {
            __extends(Spele, _super);
            function Spele(game, scaleFactor) {
                var _this = _super.call(this, game, null, 'splash-background') || this;
                _this.back = _this.game.make.graphics(0, 0);
                _this.add(_this.back);
                _this.resize(scaleFactor);
                return _this;
            }
            Spele.prototype.resize = function (scaleFactor) {
                var width = (this.game.width < 1) ? 1 : this.game.width, height = (this.game.height < 1) ? 1 : this.game.height;
                this.back.clear()
                    .beginFill(0x4a72ad)
                    .drawRect(0, 0, width, height);
            };
            Spele.prototype.update = function () {
            };
            Spele.prototype.destroy = function (destroyChildren) {
                _super.prototype.destroy.call(this, destroyChildren);
                this.back.destroy(true);
                this.back = null;
            };
            return Spele;
        }(Phaser.Group));
        SplashScreenBackgrounds.Spele = Spele;
    })(SplashScreenBackgrounds = Fabrique.SplashScreenBackgrounds || (Fabrique.SplashScreenBackgrounds = {}));
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var SplashScreenBackgrounds;
    (function (SplashScreenBackgrounds) {
        var Spil = (function (_super) {
            __extends(Spil, _super);
            function Spil(game, scaleFactor) {
                var _this = _super.call(this, game, null, 'splash-background') || this;
                _this.back = _this.game.make.graphics(0, 0);
                _this.add(_this.back);
                _this.resize(scaleFactor);
                return _this;
            }
            Spil.prototype.resize = function (scaleFactor) {
                var width = (this.game.width < 1) ? 1 : this.game.width, height = (this.game.height < 1) ? 1 : this.game.height;
                this.back.clear()
                    .beginFill(0x0C486C)
                    .drawRect(0, 0, width, height);
            };
            Spil.prototype.destroy = function (destroyChildren) {
                _super.prototype.destroy.call(this, destroyChildren);
                this.back.destroy(true);
                this.back = null;
            };
            return Spil;
        }(Phaser.Group));
        SplashScreenBackgrounds.Spil = Spil;
    })(SplashScreenBackgrounds = Fabrique.SplashScreenBackgrounds || (Fabrique.SplashScreenBackgrounds = {}));
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var SplashScreenBackgrounds;
    (function (SplashScreenBackgrounds) {
        var Yepi = (function (_super) {
            __extends(Yepi, _super);
            function Yepi(game, scaleFactor) {
                var _this = _super.call(this, game, null, 'splash-background') || this;
                _this.back = _this.game.make.graphics(0, 0);
                _this.gradientBitmap = _this.game.make.bitmapData(1, 1);
                _this.gradient = _this.game.make.sprite(0, 0, _this.gradientBitmap);
                _this.add(_this.back);
                _this.add(_this.gradient);
                _this.resize(scaleFactor);
                return _this;
            }
            Yepi.prototype.resize = function (scaleFactor) {
                var width = (this.game.width < 1) ? 1 : this.game.width, height = (this.game.height < 1) ? 1 : this.game.height;
                this.back.clear()
                    .beginFill(0x0573a7)
                    .drawRect(0, 0, width, height);
                this.gradientBitmap.resize(width, height);
                this.gradientBitmap.context.clearRect(0, 0, width, height);
                var grd = this.gradientBitmap.context.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, height / 2);
                grd.addColorStop(0, "rgba(0, 81, 125, 0)");
                grd.addColorStop(1, "rgba(0, 81, 125, 1)");
                this.gradientBitmap.context.fillStyle = grd;
                this.gradientBitmap.context.fillRect(0, 0, width, height);
                var grd2 = this.gradientBitmap.context.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, height / 2);
                grd2.addColorStop(0, "rgba(4, 176, 240, 1)");
                grd2.addColorStop(1, "rgba(4, 176, 240, 0)");
                this.gradientBitmap.context.fillStyle = grd2;
                this.gradientBitmap.context.fillRect(0, 0, width, height);
            };
            Yepi.prototype.update = function () {
            };
            Yepi.prototype.destroy = function (destroyChildren) {
                _super.prototype.destroy.call(this, destroyChildren);
                this.back.destroy(true);
                this.gradientBitmap.destroy();
                this.gradient.destroy(true);
                this.back = null;
                this.gradientBitmap = null;
                this.gradient = null;
            };
            return Yepi;
        }(Phaser.Group));
        SplashScreenBackgrounds.Yepi = Yepi;
    })(SplashScreenBackgrounds = Fabrique.SplashScreenBackgrounds || (Fabrique.SplashScreenBackgrounds = {}));
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var UtmTargets;
    (function (UtmTargets) {
        UtmTargets[UtmTargets["splashscreen"] = 0] = "splashscreen";
        UtmTargets[UtmTargets["logo"] = 1] = "logo";
        UtmTargets[UtmTargets["facebook"] = 2] = "facebook";
        UtmTargets[UtmTargets["twitter"] = 3] = "twitter";
        UtmTargets[UtmTargets["playstore"] = 4] = "playstore";
        UtmTargets[UtmTargets["appstore"] = 5] = "appstore";
        UtmTargets[UtmTargets["more_games"] = 6] = "more_games";
        UtmTargets[UtmTargets["download_game"] = 7] = "download_game";
        UtmTargets[UtmTargets["walkthrough"] = 8] = "walkthrough";
        UtmTargets[UtmTargets["disclaimer"] = 9] = "disclaimer";
        UtmTargets[UtmTargets["highscores"] = 10] = "highscores";
    })(UtmTargets = Fabrique.UtmTargets || (Fabrique.UtmTargets = {}));
    var Branding = (function () {
        function Branding() {
        }
        Branding.setSiteLock = function (data) {
            Branding.siteLocks = data;
        };
        Branding.preloadImages = function (game) {
            var imageName;
            if (Fabrique.Utils.isOnDevice(game) || Branding.isAirfi()) {
                Fabrique.Utils.ASSET_LOCATION = 'assets/';
            }
            else if (Fabrique.Utils.getSourceSite(true) === 'fbrq.io') {
                Fabrique.Utils.ASSET_LOCATION = 'https://' + window.location.host + '/@azerion/splash/assets/';
            }
            switch (Fabrique.Utils.getBrandingDomain()) {
                case Fabrique.BrandingDomain.Spele:
                    imageName = 'spele';
                    break;
                case Fabrique.BrandingDomain.PlayCell:
                    imageName = 'playcell';
                    break;
                case Fabrique.BrandingDomain.GameCell:
                    imageName = 'gamecell';
                    break;
                case Fabrique.BrandingDomain.Yepi:
                    imageName = 'yepi';
                    break;
                case Fabrique.BrandingDomain.Spil:
                    imageName = 'spil';
                    break;
                case Fabrique.BrandingDomain.Admeen:
                    imageName = 'admeen';
                    break;
                case Fabrique.BrandingDomain.Bild:
                    imageName = 'bild';
                    break;
                default:
                case Fabrique.BrandingDomain.Kizi:
                    imageName = 'kizi';
                    break;
                case Fabrique.BrandingDomain.Funnygames:
                    imageName = 'funnygames';
                    break;
            }
            game.load.crossOrigin = 'anonymous';
            game.load.image(Branding.LOGO_KEY, Fabrique.Utils.ASSET_LOCATION + 'images/branding_logo_' + imageName + '_small.png');
        };
        Branding.openCampaignLink = function (game, gameTitle, type) {
            if (Fabrique.Utils.isOnDevice(game) || Branding.isSpecial(game) || !Branding.outGoingLinksAllowed(game)) {
                return null;
            }
            var host = Fabrique.Utils.getSourceSite();
            var url;
            var win;
            var protocol = (Fabrique.Utils.isOnDevice(game)) ? 'https://' : '//';
            switch (Fabrique.Utils.getBrandingDomain()) {
                case Fabrique.BrandingDomain.Spele:
                    url = protocol + 'www.spele.nl';
                    break;
                case Fabrique.BrandingDomain.Yepi:
                    url = protocol + 'www.yepi.com';
                    break;
                case Fabrique.BrandingDomain.Admeen:
                    url = 'https://media.admeen.com/branding/link.php';
                    win = window.open(url, '_blank');
                    if (win && win.focus) {
                        win.focus();
                    }
                    return;
                case Fabrique.BrandingDomain.PlayCell:
                    url = protocol + 'www.playcell.com';
                    break;
                case Fabrique.BrandingDomain.GameCell:
                    url = protocol + 'www.gamecell.com';
                    break;
                default:
                case Fabrique.BrandingDomain.Kizi:
                    url = 'http://www.kizi.com';
                    break;
                case Fabrique.BrandingDomain.Bild:
                    win = window.open(protocol + 'www.bildspielt.de', '_blank');
                    if (win && win.focus) {
                        win.focus();
                    }
                    return;
                case Fabrique.BrandingDomain.Funnygames:
                    url = protocol + 'www.funnygames.nu';
                    break;
            }
            var utmContent = (typeof type === 'string') ? type : UtmTargets[type];
            win = window.open(url +
                '/?utm_source=' +
                host +
                '&utm_medium=html5&utm_term=' +
                gameTitle +
                '&utm_content=' +
                utmContent +
                '&utm_campaign=Gamedistribution', '_blank');
            if (win && win.focus) {
                win.focus();
            }
        };
        Branding.getLogoWithLink = function (game, gameTitle) {
            var logo = new Phaser.Image(game, 0, 0, Branding.LOGO_KEY);
            if (!Fabrique.Utils.isOnDevice(game) && !Branding.isContracted(game) && !Branding.isSpecial(game) && !Branding.isAirfi()) {
                logo.inputEnabled = true;
                logo.input.useHandCursor = true;
                logo.events.onInputUp.add(function () {
                    Fabrique.Branding.openCampaignLink(game, gameTitle, Fabrique.UtmTargets.logo);
                }, this);
            }
            logo.visible = !Branding.isSpecial(game);
            return logo;
        };
        Branding.isInternal = function (game) {
            return Branding.hostMatchesList(game.cache.getJSON(Branding.INTERNAL_PORTALS_KEY));
        };
        Branding.isContracted = function (game) {
            return Branding.hostMatchesList(game.cache.getJSON(Branding.CONTRACTED_PORTALS_KEY));
        };
        Branding.isSpecial = function (game) {
            return Branding.hostMatchesList(game.cache.getJSON(Branding.SPECIAL_PORTALS_KEY));
        };
        Branding.isAdmeen = function () {
            if (!Branding.siteLocks || !Branding.siteLocks.hasOwnProperty('admeen')) {
                return false;
            }
            var admeen = Branding.siteLocks['admeen'];
            return Branding.hostMatchesList(admeen);
        };
        Branding.isKongregate = function () {
            if (!Branding.siteLocks || !Branding.siteLocks.hasOwnProperty('kongregate')) {
                return false;
            }
            var kongregate = Branding.siteLocks['kongregate'];
            return Branding.hostMatchesList(kongregate);
        };
        Branding.isNewgrounds = function () {
            if (!Branding.siteLocks || !Branding.siteLocks.hasOwnProperty('newgrounds')) {
                return false;
            }
            var newgrounds = Branding.siteLocks['newgrounds'];
            return Branding.hostMatchesList(newgrounds);
        };
        Branding.isBild = function () {
            if (window.location.host === 'bild.fbrq.io' || window.location.host.indexOf('contentfleet.com') !== -1) {
                return true;
            }
            return false;
        };
        Branding.isBip = function () {
            if (window.location.search.indexOf('bipgaming') !== -1 || window.location.host === 'bip.fbrq.io') {
                return true;
            }
            return false;
        };
        Branding.isPlaycellApp = function () {
            if (window.location.search.indexOf('playcellApp') !== -1) {
                return true;
            }
            return false;
        };
        Branding.isSpil = function () {
            return document.referrer.indexOf('gameplayer.io') !== -1;
        };
        Branding.isAirfi = function () {
            return window.hasOwnProperty('airfi') ? window.airfi : false;
        };
        Branding.outGoingLinksAllowed = function (game) {
            if (Branding.isAirfi() || Branding.isContracted(game)) {
                return false;
            }
            if (window.hasOwnProperty('fbrqLA')) {
                return window.fbrqLA;
            }
            return true;
        };
        Branding.hostMatchesList = function (portals) {
            portals = portals || [];
            var host = Fabrique.Utils.getSourceSite();
            for (var id = 0; id < portals.length; id++) {
                if (host === portals[id]) {
                    return true;
                }
            }
            return false;
        };
        return Branding;
    }());
    Branding.LOGO_KEY = 'branding_logo';
    Branding.INTERNAL_PORTALS_KEY = 'branding_portals';
    Branding.CONTRACTED_PORTALS_KEY = 'branding_contracted';
    Branding.SPECIAL_PORTALS_KEY = 'branding_special';
    Branding.SITELOCK_PORTALS = 'sitelock_portals';
    Branding.GAME_ICONS_KEY = 'more_games';
    Fabrique.Branding = Branding;
})(Fabrique || (Fabrique = {}));
if (typeof addScript !== 'function') {
    function addScript(src, buster, callback) {
        var s = document.createElement('script');
        s.setAttribute('src', src + '?v=' + buster);
        if (typeof callback === 'function') {
            s.onload = callback;
        }
        document.body.appendChild(s);
    }
}
var Fabrique;
(function (Fabrique) {
    var PortalScripts = (function () {
        function PortalScripts() {
        }
        PortalScripts.loadPortalScript = function (siteLockList) {
            if (siteLockList && siteLockList.hasOwnProperty('minijuegos') && siteLockList['minijuegos'].indexOf(Fabrique.Utils.getSourceSite()) !== -1) {
                if (window.mpConfig !== undefined) {
                    window.mpConfig.partner = 'orange-games';
                }
                else {
                    window.mpConfig = {
                        partner: 'orange-games'
                    };
                }
                addScript('https://ext.minijuegosgratis.com/external-host/main.js', Date.now() / 1000);
            }
            if (siteLockList && siteLockList.hasOwnProperty('kongregate') && siteLockList['kongregate'].indexOf(Fabrique.Utils.getSourceSite()) !== -1) {
                addScript('https://cdn1.kongregate.com/javascripts/kongregate_api.js', Date.now() / 1000, function () {
                    if (typeof kongregateAPI !== 'undefined') {
                        kongregateAPI.loadAPI(function () {
                            window.kongregate = kongregateAPI.getAPI();
                        });
                    }
                });
            }
            if (siteLockList && siteLockList.hasOwnProperty('newgrounds') && siteLockList['newgrounds'].indexOf(Fabrique.Utils.getSourceSite()) !== -1) {
                addScript('https://cdn.fbrq.io/@azerion/splash/assets/scripts/newgroundsio.min.js', Date.now() / 1000);
            }
        };
        return PortalScripts;
    }());
    Fabrique.PortalScripts = PortalScripts;
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var Tubia = (function () {
        function Tubia() {
        }
        Tubia.initialize = function (game, id, title, category) {
            var gameElement = (typeof game.parent === 'string') ? document.getElementById(game.parent) : game.parent;
            Tubia.container = gameElement.parentNode.appendChild(document.createElement('div'));
            Tubia.container.id = 'phaser-vooxe-container';
            Tubia.container.style.position = 'absolute';
            Tubia.container.style.zIndex = '9999';
            Tubia.container.style.display = 'none';
            Tubia.container.style.top = '0';
            Tubia.container.style.left = '0';
            Tubia.container.style.width = '100%';
            Tubia.container.style.height = '100%';
            Tubia.container.style.overflow = 'hidden';
            var closeContainer = Tubia.container.appendChild(document.createElement('div'));
            closeContainer.style.width = '50px';
            closeContainer.style.height = '50px';
            closeContainer.style.position = 'absolute';
            closeContainer.style.right = '300px';
            closeContainer.style.zIndex = '99';
            closeContainer.style.backgroundColor = '#000000';
            var closeButton = closeContainer.appendChild(document.createElement('div'));
            closeButton.innerHTML = '&#x274c;';
            closeButton.style.color = '#ffffff';
            closeButton.style.cssFloat = 'right';
            closeButton.style.fontSize = '40px';
            closeButton.style.marginRight = '5px';
            closeButton.style.cursor = 'pointer';
            closeButton.addEventListener('click', function () { return Tubia.hide(); });
            var settings = {
                container: 'phaser-vooxe-container',
                gameId: id,
                publisherId: "dc63a91fa184423482808bed4d782320",
                width: '100%',
                height: '100%',
                title: title,
                category: category,
                langCode: "en-us",
                autoplay: "no",
                onFound: function (data) {
                },
                onError: function (data) {
                },
                onReady: function (player) {
                    Tubia.playerInstance = player;
                    var frame = Tubia.container.getElementsByTagName('iframe')[0];
                    frame.width = window.innerWidth.toString();
                    frame.height = window.innerHeight.toString();
                }
            };
            (function (i, s, o, g, r, a, m) {
                i['VooxeVideo'] = r;
                i[r] = i[r] || function () { (i[r].q = i[r].q || []).push(arguments); };
                i[r].l = Date.now();
                a = s.createElement(o);
                m = s.getElementsByTagName(o)[0];
                a.async = 1;
                a.src = g;
                m.parentNode.insertBefore(a, m);
            })(window, document, 'script', '//video-static.vooxe.com/libs/gd/gd.js', 'gdPlayer', undefined, undefined);
            gdPlayer(settings);
        };
        Tubia.play = function (seekTime) {
            if (Tubia.playerInstance === null) {
                return false;
            }
            Tubia.playerInstance.play(seekTime);
            return true;
        };
        Tubia.pause = function () {
            if (Tubia.playerInstance === null) {
                return false;
            }
            Tubia.playerInstance.pause();
            return true;
        };
        Tubia.show = function () {
            if (Tubia.playerInstance === null) {
                return false;
            }
            Tubia.container.style.display = 'block';
            return true;
        };
        Tubia.hide = function () {
            if (Tubia.playerInstance === null) {
                return false;
            }
            Tubia.pause();
            Tubia.container.style.display = 'none';
            Tubia.onClose.dispatch();
            return true;
        };
        Tubia.setVolume = function (volume) {
            if (Tubia.playerInstance === null) {
                return;
            }
            if (volume > 1 || volume < 0) {
                return;
            }
            Tubia.playerInstance.setVolume(volume);
        };
        Tubia.getCuePoints = function () {
            if (Tubia.playerInstance === null) {
                return;
            }
            return Tubia.playerInstance.cuePoints();
        };
        return Tubia;
    }());
    Tubia.playerInstance = null;
    Tubia.onClose = new Phaser.Signal();
    Fabrique.Tubia = Tubia;
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var BrandingDomain;
    (function (BrandingDomain) {
        BrandingDomain[BrandingDomain["Neutral"] = 0] = "Neutral";
        BrandingDomain[BrandingDomain["Yepi"] = 1] = "Yepi";
        BrandingDomain[BrandingDomain["Spele"] = 2] = "Spele";
        BrandingDomain[BrandingDomain["Funnygames"] = 3] = "Funnygames";
        BrandingDomain[BrandingDomain["Kizi"] = 4] = "Kizi";
        BrandingDomain[BrandingDomain["PlayCell"] = 5] = "PlayCell";
        BrandingDomain[BrandingDomain["GameCell"] = 6] = "GameCell";
        BrandingDomain[BrandingDomain["Bild"] = 7] = "Bild";
        BrandingDomain[BrandingDomain["Spil"] = 8] = "Spil";
        BrandingDomain[BrandingDomain["Admeen"] = 9] = "Admeen";
    })(BrandingDomain = Fabrique.BrandingDomain || (Fabrique.BrandingDomain = {}));
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var MoreGames;
    (function (MoreGames) {
        var Item = (function (_super) {
            __extends(Item, _super);
            function Item(game, gameInfo, x, y, iconSize, height, bgColor) {
                var _this = _super.call(this, game, x, y, '', null, null) || this;
                _this.onInputUp.add(_this.openGame, _this);
                _this.id = gameInfo.data.key;
                _this.url = gameInfo.data.url;
                _this.icon = _this.game.add.image(0, 0, gameInfo.data.key);
                _this.icon.width = iconSize;
                _this.icon.height = iconSize;
                _this.input.priorityID = 680;
                _this.addChild(_this.icon);
                var graphic = _this.game.make.graphics(0, 0);
                graphic.beginFill(bgColor)
                    .drawRect(0, 0, iconSize, height - iconSize)
                    .endFill();
                _this.titleBg = _this.game.add.image(0, iconSize, graphic.generateTexture());
                _this.addChild(_this.titleBg);
                var titleTxt = gameInfo.data.title;
                if (titleTxt.length > 16) {
                    titleTxt = titleTxt.replace(titleTxt.substring(14, titleTxt.length), '...');
                }
                _this.title = _this.game.add.text(iconSize / 2, _this.titleBg.y + (height - iconSize) / 2 + 4, titleTxt.toUpperCase(), {
                    'font': 'bold ' + ((height - iconSize) * 0.35) + 'px Arial',
                    'fill': '#FFF',
                    align: 'center',
                    wordWrap: true,
                    wordWrapWidth: iconSize - 10
                });
                _this.title.anchor.set(0.5, 0.5);
                _this.addChild(_this.title);
                graphic = _this.game.make.graphics(0, 0);
                graphic.beginFill(0xFFFFFF)
                    .drawCircle(0, 0, 80)
                    .beginFill(bgColor)
                    .lineTo(-15, -25)
                    .lineTo(25, 0)
                    .lineTo(-15, 25)
                    .lineTo(-15, -25)
                    .endFill();
                _this.playImg = _this.game.add.image(iconSize / 2, iconSize / 3 * 2.7, graphic.generateTexture());
                _this.playImg.anchor.set(0.5, 0.5);
                _this.addChild(_this.playImg);
                return _this;
            }
            Item.prototype.openGame = function () {
                if (this.game.analytics) {
                    this.game.analytics.google.sendGenericEvent('MoreGames', 'Click', this.id);
                }
                if (this.url.indexOf('http://') !== -1) {
                    this.url.replace('http:', '');
                }
                var win = window.open(this.url, '_self');
                if (win && win.focus) {
                    win.focus();
                }
            };
            Item.prototype.destroy = function () {
                this.onInputUp.remove(this.openGame, this);
                _super.prototype.destroy.call(this);
                this.removedFromWorld();
            };
            return Item;
        }(Phaser.Button));
        MoreGames.Item = Item;
    })(MoreGames = Fabrique.MoreGames || (Fabrique.MoreGames = {}));
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var MoreGames;
    (function (MoreGames) {
        var Menu = (function (_super) {
            __extends(Menu, _super);
            function Menu(game, gameName) {
                var _this = _super.call(this, game, null, 'moreGames-background') || this;
                _this.size = 800;
                _this.items = [];
                _this.offset = 14;
                _this.isDestroyed = false;
                _this.gameName = gameName;
                _this.deviceRatio = game.width / _this.size;
                _this.overlay = game.add.graphics(0, 0);
                _this.overlay.beginFill(0x000000, 0.4)
                    .drawRect(0, 0, game.width, game.height)
                    .endFill();
                _this.overlay.pivot.set(game.width / 2, game.height / 2);
                _this.overlay.inputEnabled = true;
                _this.overlay.input.priorityID = 660;
                _this.onClose = new Phaser.Signal();
                _this.overlay.events.onInputUp.add(function () {
                    _this.hide();
                });
                _this.add(_this.overlay);
                _this.menuGrp = new Phaser.Group(game, _this, 'menuGrp');
                _this.add(_this.menuGrp);
                var backgroundGr = game.make.graphics(0, 0);
                backgroundGr.beginFill(0x26426A)
                    .drawRoundedRect(0, 0, _this.size, _this.size + 20, 15)
                    .endFill();
                _this.background = _this.game.add.image(0, 0, backgroundGr.generateTexture());
                _this.background.anchor.set(0.5);
                _this.background.inputEnabled = true;
                _this.background.input.priorityID = 670;
                _this.background.input.useHandCursor = false;
                _this.menuGrp.add(_this.background);
                _this.logoBtn = _this.game.add.button(0, -(_this.background.height / 2) + _this.offset, Fabrique.Branding.LOGO_KEY, function () {
                    Fabrique.Branding.openCampaignLink(_this.game, _this.gameName, Fabrique.UtmTargets.more_games);
                }, _this);
                _this.logoBtn.scale.setTo(1);
                _this.logoBtn.anchor.set(0.5, 0);
                _this.menuGrp.add(_this.logoBtn);
                _this.closeBtn = game.add.button(_this.size / 2 - 10, -(_this.size / 2) + 25, 'close_btn', _this.hide, _this);
                _this.closeBtn.anchor.set(1);
                _this.closeBtn.input.priorityID = 680;
                _this.menuGrp.add(_this.closeBtn);
                _this.createItems();
                var moreGamesGr = game.make.graphics(0, 0);
                moreGamesGr.beginFill(0x26426A)
                    .drawRect(0, 0, 270, 40)
                    .endFill();
                _this.moreGamesBtn = game.add.button(0, _this.background.y + _this.background.height / 2 - moreGamesGr.height - _this.offset, '', function () {
                    Fabrique.Branding.openCampaignLink(_this.game, _this.gameName, Fabrique.UtmTargets.more_games);
                }, _this);
                _this.moreGamesBtn.texture = moreGamesGr.generateTexture();
                _this.moreGamesBtn.input.priorityID = 680;
                _this.moreGamesBtn.anchor.set(0.5, 0);
                _this.menuGrp.add(_this.moreGamesBtn);
                var moreGamesTextStyle = {
                    font: "bold 26px Tahoma",
                    fill: "#ffffff"
                };
                _this.moreGamesText = game.add.text(0, _this.moreGamesBtn.height / 2 + 2, "PLAY MORE GAMES", moreGamesTextStyle);
                _this.moreGamesText.anchor.set(0.5);
                _this.moreGamesBtn.addChild(_this.moreGamesText);
                _this.visible = false;
                _this.resize();
                _this.resizeListener = function () {
                    setTimeout(function () {
                        if (!_this.isDestroyed) {
                            _this.resize();
                        }
                    }, 100);
                };
                _this.game.scale.onSizeChange.add(_this.resizeListener, _this);
                return _this;
            }
            Menu.prototype.createItems = function () {
                this.itemGrp = this.game.make.group(this, 'items');
                this.itemGrp.x = 0;
                this.itemGrp.y = this.size / 2 + this.logoBtn.y + this.logoBtn.height;
                this.menuGrp.add(this.itemGrp);
                var games = this.game.cache.getJSON(Fabrique.Branding.GAME_ICONS_KEY);
                var gameItem;
                var columns = 3;
                var width = Math.floor(this.size / columns - this.offset * 1.25);
                var height = Math.floor(width + width * 0.25);
                var index = 0;
                var x, y, color;
                for (var key in games) {
                    if (games.hasOwnProperty(key) && index < 6 && !this.isCurrentGame(key)) {
                        x = (index % columns) * width + this.offset + (index % columns) * this.offset;
                        y = Math.floor(index / columns) * height + this.offset + Math.floor(index / columns) * this.offset;
                        color = index % Menu.BG_COLORS.length;
                        gameItem = new MoreGames.Item(this.game, games[key], x - (this.size / 2), y - (this.size / 2), width, height, Menu.BG_COLORS[color]);
                        this.itemGrp.add(gameItem);
                        this.items.push(gameItem);
                        index++;
                    }
                }
            };
            Menu.prototype.isCurrentGame = function (game) {
                var currentUrl = window.location.href.replace(/-/g, '');
                game = game.replace(/-/g, '');
                return currentUrl.indexOf(game) >= 0;
            };
            Menu.prototype.show = function () {
                if (this.visible) {
                    return;
                }
                if (this.game.analytics) {
                    this.game.analytics.google.sendScreenView('moregames');
                    this.game.analytics.google.sendGenericEvent('MoreGames', 'Open');
                }
                this.visible = true;
            };
            Menu.prototype.hide = function () {
                if (!this.visible) {
                    return;
                }
                this.visible = false;
                if (this.game.analytics) {
                    this.game.analytics.google.sendGenericEvent('MoreGames', 'Close');
                }
                if (this.onClose) {
                    this.onClose.dispatch();
                }
            };
            Menu.preloadImages = function (game) {
                var host = Fabrique.Utils.getSourceSite();
                var imageName;
                if (Fabrique.Utils.isOnDevice(game) || Fabrique.Branding.isAirfi()) {
                    Fabrique.Utils.ASSET_LOCATION = 'assets/';
                }
                else if (Fabrique.Utils.getSourceSite(true) === 'fbrq.io') {
                    Fabrique.Utils.ASSET_LOCATION = '//' + window.location.host + '/@azerion/splash/assets/';
                }
                game.load.crossOrigin = 'anonymous';
                game.load.image('close_btn', Fabrique.Utils.ASSET_LOCATION + 'images/close_btn.png');
                var games = game.cache.getJSON(Fabrique.Branding.GAME_ICONS_KEY);
                for (var key in games) {
                    if (games.hasOwnProperty(key)) {
                        games[key].data.key = key;
                        game.load.image(key, Fabrique.Utils.ASSET_LOCATION + 'icons/' + key + '.png');
                    }
                }
            };
            Menu.prototype.getScale = function () {
                if (this.game.height > this.game.width && this.game.width < this.size) {
                    return (this.game.width - 20) / this.size;
                }
                else if (this.game.width > this.game.height && this.game.height < this.size) {
                    return (this.game.height - 40) / this.size;
                }
                return 1;
            };
            Menu.prototype.resize = function () {
                this.scaleFactor = this.getScale();
                this.overlay.clear()
                    .beginFill(0x000000, 0.4)
                    .drawRect(0, 0, this.game.width, this.game.height)
                    .endFill();
                this.overlay.pivot.set(this.game.width / 2, this.game.height / 2);
                this.menuGrp.scale.set(this.scaleFactor);
            };
            Menu.prototype.destroy = function () {
                this.game.scale.onSizeChange.remove(this.resizeListener, this);
                if (!this.isDestroyed) {
                    this.overlay.destroy(true);
                    this.overlay = null;
                    this.itemGrp.destroy(true);
                    this.itemGrp = null;
                    this.menuGrp.destroy(true);
                    this.menuGrp = null;
                    this.background.destroy();
                    this.background = null;
                    this.closeBtn.destroy();
                    this.closeBtn = null;
                    this.moreGamesBtn.destroy();
                    this.moreGamesBtn = null;
                    this.moreGamesText.destroy();
                    this.moreGamesText = null;
                    this.logoBtn.destroy();
                    this.logoBtn = null;
                    this.onClose.removeAll();
                    this.onClose = null;
                    this.items.forEach(function (item) {
                        item.destroy();
                    });
                }
                this.isDestroyed = true;
                this.removeAll(true);
                _super.prototype.destroy.call(this);
            };
            return Menu;
        }(Phaser.Group));
        Menu.BG_COLORS = [
            0x2196F3,
            0x9C27B0,
            0xF32C1E,
            0xEF6C00,
            0xF9A825,
            0x4CAF50
        ];
        MoreGames.Menu = Menu;
    })(MoreGames = Fabrique.MoreGames || (Fabrique.MoreGames = {}));
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var Plugins;
    (function (Plugins) {
        var GameAnalytics = (function (_super) {
            __extends(GameAnalytics, _super);
            function GameAnalytics(game, parent) {
                var _this = _super.call(this, game, parent) || this;
                _this.ga = GA.getInstance();
                if (!game.hasOwnProperty('analytics')) {
                    game.analytics = {
                        game: _this
                    };
                }
                else {
                    Object.defineProperty(game.analytics, 'game', { value: _this });
                }
                return _this;
            }
            GameAnalytics.prototype.setup = function (key, secret, buildId, user, trackErrors) {
                if (trackErrors === void 0) { trackErrors = true; }
                this.ga.init(key, secret, buildId, user)
                    .addEvent(new GA.Events.User());
                if (trackErrors) {
                    this.setupErrorTracking();
                }
            };
            GameAnalytics.prototype.createUser = function (userId, facebookId, gender, birthYear) {
                return new GA.User(userId, facebookId, gender, birthYear);
            };
            GameAnalytics.prototype.addEvent = function (event) {
                this.ga.addEvent(event);
            };
            GameAnalytics.prototype.sendEvents = function () {
                this.ga.sendData();
            };
            GameAnalytics.prototype.setupErrorTracking = function () {
                var _this = this;
                var triggeredErrors = [];
                window.addEventListener('error', function (event) {
                    if (triggeredErrors.indexOf(event.message) !== -1) {
                        return;
                    }
                    triggeredErrors.push(event.message);
                    var message = 'Error: ' + event.message;
                    if (event.filename) {
                        message += '\nurl: ' + event.filename;
                    }
                    if (event.lineno) {
                        message += '\nline: ' + event.lineno;
                    }
                    if (event.colno) {
                        message += '\ncolumn: ' + event.colno;
                    }
                    if (event.error) {
                        message += '\nDetails: ' + event.error;
                    }
                    _this.ga.addEvent(new GA.Events.Exception(GA.Events.ErrorSeverity.critical, message))
                        .sendData();
                });
                window.addEventListener('error', function (event) {
                    var stack = event.message;
                    if (event.hasOwnProperty('error') && event.error.hasOwnProperty('stack')) {
                        stack = event.error.stack;
                    }
                    _this.ga.addEvent(new GA.Events.Exception(GA.Events.ErrorSeverity.critical, stack))
                        .sendData();
                });
            };
            return GameAnalytics;
        }(Phaser.Plugin));
        Plugins.GameAnalytics = GameAnalytics;
    })(Plugins = Fabrique.Plugins || (Fabrique.Plugins = {}));
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var Plugins;
    (function (Plugins) {
        var GoogleAnalytics = (function (_super) {
            __extends(GoogleAnalytics, _super);
            function GoogleAnalytics(game, parent) {
                var _this = _super.call(this, game, parent) || this;
                if (!game.hasOwnProperty('analytics')) {
                    game.analytics = {
                        google: _this
                    };
                }
                else {
                    Object.defineProperty(game.analytics, 'google', { value: _this });
                }
                var protocol = (Fabrique.Utils.isOnDevice(game)) ? 'https://' : '//';
                (function (i, s, o, g, r, a, m) {
                    i['GoogleAnalyticsObject'] = r;
                    i[r] = (i[r]) ? i[r] : function () {
                        (i[r].q = i[r].q || []).push(arguments);
                    };
                    i[r].l = Date.now();
                    a = s.createElement(o);
                    m = s.getElementsByTagName(o)[0];
                    a.async = 1;
                    a.src = g;
                    m.parentNode.insertBefore(a, m);
                })(window, document, 'script', protocol + 'www.google-analytics.com/analytics.js', 'ga');
                return _this;
            }
            GoogleAnalytics.prototype.setup = function (analyticsId, appName, appVersion, trackerWrapper, sampleRate) {
                if (trackerWrapper === void 0) { trackerWrapper = 'auto'; }
                if (sampleRate === void 0) { sampleRate = 100; }
                ga('create', analyticsId, trackerWrapper, {
                    sampleRate: sampleRate
                });
                if (Fabrique.Utils.isOnDevice(this.game)) {
                    ga('set', 'checkProtocolTask', null);
                }
                if (undefined !== appName) {
                    ga('set', 'appName', appName);
                }
                if (undefined !== appName) {
                    ga('set', 'appVersion', appVersion);
                }
                ga('send', 'pageview');
                if (trackerWrapper !== 'auto') {
                    var settings = { name: 'fbrq', sampleRate: 1 };
                    for (var key in trackerWrapper) {
                        if (trackerWrapper.hasOwnProperty(key)) {
                            settings[key] = trackerWrapper[key];
                        }
                    }
                    ga('create', 'UA-60359297-50', settings);
                }
                else {
                    ga('create', 'UA-60359297-50', trackerWrapper, 'fbrq', {
                        sampleRate: 1
                    });
                }
                if (Fabrique.Branding.isSpil()) {
                    var referrer = Fabrique.Utils.getReferrer(decodeURIComponent(document.referrer));
                    ga('fbrq.set', 'referrer', referrer);
                    ga('set', 'referrer', referrer);
                }
                if (Fabrique.Utils.isOnDevice(this.game)) {
                    ga('fbrq.set', 'checkProtocolTask', null);
                }
                ga('fbrq.set', 'appName', 'All');
                ga('fbrq.send', 'pageview');
                return ga;
            };
            GoogleAnalytics.prototype.sendScreenView = function (screenName) {
                ga('fbrq.send', 'screenview', {
                    'screenName': screenName
                });
                ga('send', 'screenview', {
                    'screenName': screenName
                });
            };
            GoogleAnalytics.prototype.sendGenericEvent = function (category, action, label) {
                ga('fbrq.send', 'event', category, action, label);
                ga('send', 'event', category, action, label);
            };
            return GoogleAnalytics;
        }(Phaser.Plugin));
        Plugins.GoogleAnalytics = GoogleAnalytics;
    })(Plugins = Fabrique.Plugins || (Fabrique.Plugins = {}));
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var Plugins;
    (function (Plugins) {
        var GameEvents = (function (_super) {
            __extends(GameEvents, _super);
            function GameEvents(game, parent) {
                var _this = _super.call(this, game, parent) || this;
                if (!game.hasOwnProperty('events')) {
                    game.events = {
                        onGameStart: new Phaser.Signal(),
                        onGameEnd: new Phaser.Signal(),
                        onLevelStart: new Phaser.Signal(),
                        onLevelEnd: new Phaser.Signal(),
                        onPause: new Phaser.Signal(),
                        onResume: new Phaser.Signal()
                    };
                }
                else {
                    console.warn('Events property already exists on game');
                }
                return _this;
            }
            return GameEvents;
        }(Phaser.Plugin));
        Plugins.GameEvents = GameEvents;
    })(Plugins = Fabrique.Plugins || (Fabrique.Plugins = {}));
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var SplashScreen;
    (function (SplashScreen) {
        var Preloader = (function (_super) {
            __extends(Preloader, _super);
            function Preloader() {
                var _this = _super.call(this) || this;
                _this.name = Preloader.Name;
                _this.scaleFactor = 1;
                return _this;
            }
            Preloader.prototype.init = function (config) {
                this.config = config;
                Preloader.SPLASH_OVERRIDE = (typeof config.splashOverride === 'number') ? config.splashOverride : false;
                this.game.scale.onSizeChange.add(this.resize, this);
                if (!this.game.load.spine === undefined) {
                    throw new Error('You tried to play the Splash screen without spine support enabled!');
                }
                if (Fabrique.Utils.isOnDevice(this.game) || Fabrique.Branding.isAirfi()) {
                    Fabrique.Utils.ASSET_LOCATION = 'assets/';
                }
                else if (Fabrique.Utils.getSourceSite(true) === 'fbrq.io') {
                    Fabrique.Utils.ASSET_LOCATION = 'https://' + window.location.host + '/@azerion/splash/assets/';
                }
                Fabrique.Utils.registerAudioUnlocker(this.game);
            };
            Preloader.prototype.preload = function () {
                this.scaleFactor = this.getScale();
                this.game.load.crossOrigin = 'anonymous';
                var s = (Date.now() / 1000 | 0);
                if (!Fabrique.Utils.isOnDevice(this.game)) {
                    this.game.load.json(Fabrique.Branding.INTERNAL_PORTALS_KEY, Fabrique.Utils.ASSET_LOCATION + 'json/internal.json?v=' + s);
                    this.game.load.json(Fabrique.Branding.CONTRACTED_PORTALS_KEY, Fabrique.Utils.ASSET_LOCATION + 'json/contracted.json?v=' + s);
                    this.game.load.json(Fabrique.Branding.SPECIAL_PORTALS_KEY, Fabrique.Utils.ASSET_LOCATION + 'json/special.json?v=' + s);
                    this.game.load.json(Fabrique.Branding.SITELOCK_PORTALS, Fabrique.Utils.ASSET_LOCATION + 'json/sitelock.json?v=' + s);
                    this.game.load.json(Fabrique.Branding.GAME_ICONS_KEY, Fabrique.Utils.ASSET_LOCATION + 'json/games.json?v=' + s);
                    this.game.load.json(Fabrique.Domain.KEY, Fabrique.Utils.ASSET_LOCATION + 'json/domains.json');
                }
            };
            Preloader.prototype.getScale = function () {
                if (!this.game.device.desktop) {
                    if (this.game.width < this.game.height) {
                        return (this.game.width / 6 * 4) / SplashScreen.FunnyGames.IdealWidth;
                    }
                    else {
                        return (this.game.width / 6 * 3) / SplashScreen.FunnyGames.IdealWidth;
                    }
                }
                else {
                    if (this.game.width < SplashScreen.FunnyGames.IdealWidth * 1.5) {
                        return (this.game.width / 6 * 4) / SplashScreen.FunnyGames.IdealWidth;
                    }
                }
                return 1;
            };
            Preloader.prototype.loadUpdate = function () {
            };
            Preloader.prototype.update = function () {
                if (this.background) {
                    this.background.update();
                }
            };
            Preloader.prototype.resize = function () {
                this.scaleFactor = this.getScale();
                if (this.background) {
                    this.background.resize(this.scaleFactor);
                }
            };
            Preloader.prototype.shutdown = function () {
                this.game.scale.onSizeChange.remove(this.resize, this);
                this.world.remove(this.background);
            };
            Preloader.prototype.create = function () {
                Fabrique.Domain.setList(this.cache.getJSON(Fabrique.Domain.KEY, true));
                Fabrique.PortalScripts.loadPortalScript(this.cache.getJSON(Fabrique.Branding.SITELOCK_PORTALS));
                Fabrique.Branding.setSiteLock(this.cache.getJSON(Fabrique.Branding.SITELOCK_PORTALS));
                if (Fabrique.Branding.isSpecial(this.game)) {
                    Preloader.SPLASH_OVERRIDE = Fabrique.BrandingDomain.Neutral;
                }
                switch (Fabrique.Utils.getBrandingDomain()) {
                    case Fabrique.BrandingDomain.Spele:
                        this.background = new Fabrique.SplashScreenBackgrounds.Spele(this.game, this.scaleFactor);
                        this.game.add.existing(this.background);
                        break;
                    case Fabrique.BrandingDomain.PlayCell:
                        this.background = new Fabrique.SplashScreenBackgrounds.PlayCell(this.game, this.scaleFactor);
                        this.game.add.existing(this.background);
                        break;
                    case Fabrique.BrandingDomain.GameCell:
                        this.background = new Fabrique.SplashScreenBackgrounds.GameCell(this.game, this.scaleFactor);
                        this.game.add.existing(this.background);
                        break;
                    case Fabrique.BrandingDomain.Yepi:
                        this.background = new Fabrique.SplashScreenBackgrounds.Yepi(this.game, this.scaleFactor);
                        this.game.add.existing(this.background);
                        break;
                    case Fabrique.BrandingDomain.Neutral:
                    case Fabrique.BrandingDomain.Spil:
                        this.background = new Fabrique.SplashScreenBackgrounds.Spil(this.game, this.scaleFactor);
                        this.game.add.existing(this.background);
                        break;
                    case Fabrique.BrandingDomain.Admeen:
                        this.background = new Fabrique.SplashScreenBackgrounds.Admeen(this.game, this.scaleFactor);
                        this.game.add.existing(this.background);
                        break;
                    default:
                    case Fabrique.BrandingDomain.Kizi:
                        this.background = new Fabrique.SplashScreenBackgrounds.Kizi(this.game, this.scaleFactor);
                        this.game.add.existing(this.background);
                        break;
                    case Fabrique.BrandingDomain.Bild:
                        this.background = new Fabrique.SplashScreenBackgrounds.Bild(this.game, this.scaleFactor);
                        this.game.add.existing(this.background);
                        break;
                    case Fabrique.BrandingDomain.Funnygames:
                        this.background = new Fabrique.SplashScreenBackgrounds.FunnyGames(this.game, this.scaleFactor);
                        this.game.add.existing(this.background);
                        break;
                }
                this.game.state.add(SplashScreen.SplashPreloader.Name, SplashScreen.SplashPreloader);
                this.game.state.start(SplashScreen.SplashPreloader.Name, true, false, this.config, this.background);
            };
            return Preloader;
        }(Phaser.State));
        Preloader.Name = 'preloader';
        Preloader.SPLASH_OVERRIDE = false;
        SplashScreen.Preloader = Preloader;
    })(SplashScreen = Fabrique.SplashScreen || (Fabrique.SplashScreen = {}));
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var SplashScreen;
    (function (SplashScreen) {
        var SplashPreloader = (function (_super) {
            __extends(SplashPreloader, _super);
            function SplashPreloader() {
                var _this = _super.call(this) || this;
                _this.name = SplashPreloader.Name;
                _this.scaleFactor = 1;
                return _this;
            }
            SplashPreloader.prototype.init = function (config, background) {
                this.config = config;
                this.game.scale.onSizeChange.add(this.resize, this);
                this.background = background;
                this.game.add.existing(this.background);
            };
            SplashPreloader.prototype.preload = function () {
                this.scaleFactor = this.getScale();
                this.game.load.crossOrigin = 'anonymous';
                switch (Fabrique.Utils.getBrandingDomain()) {
                    case Fabrique.BrandingDomain.Spele:
                        this.game.load.atlas('spele_atlas', Fabrique.Utils.ASSET_LOCATION + 'atlas/spele_atlas.png', Fabrique.Utils.ASSET_LOCATION + 'atlas/spele_atlas.json');
                        this.game.load.spine('jelly_skeleton', Fabrique.Utils.ASSET_LOCATION + 'spine/jelly_skeleton.json');
                        if (this.game.device.iOS) {
                            this.game.load.audio('cheer', [Fabrique.Utils.ASSET_LOCATION + 'sound/ss_intro.m4a']);
                        }
                        else {
                            this.game.load.audio('cheer', [Fabrique.Utils.ASSET_LOCATION + 'sound/ss_intro.ogg', Fabrique.Utils.ASSET_LOCATION + 'sound/ss_intro.mp3']);
                        }
                        break;
                    case Fabrique.BrandingDomain.Neutral:
                    case Fabrique.BrandingDomain.Spil:
                        this.game.add.existing(this.background);
                        this.game.load.spritesheet('fgs_play', Fabrique.Utils.ASSET_LOCATION + 'images/fgs_btn_play.png', 130, 130);
                        this.game.load.image('loader', Fabrique.Utils.ASSET_LOCATION + 'images/loader_back.png');
                        this.game.load.image('logo', Fabrique.Utils.ASSET_LOCATION + 'images/spil_logo.png');
                        break;
                    case Fabrique.BrandingDomain.PlayCell:
                        this.game.load.spine('splash_playcell', Fabrique.Utils.ASSET_LOCATION + 'spine/splash_playcell.json');
                        this.game.load.atlas('playcell_atlas', Fabrique.Utils.ASSET_LOCATION + 'atlas/playcell_atlas.png', Fabrique.Utils.ASSET_LOCATION + 'atlas/playcell_atlas.json');
                        break;
                    case Fabrique.BrandingDomain.GameCell:
                        this.game.load.atlas('gamecell_atlas', Fabrique.Utils.ASSET_LOCATION + 'atlas/gamecell_atlas.png', Fabrique.Utils.ASSET_LOCATION + 'atlas/gamecell_atlas.json');
                        this.game.load.spine('splash_gamecell', Fabrique.Utils.ASSET_LOCATION + 'spine/splash_gamecell.json');
                        break;
                    case Fabrique.BrandingDomain.Yepi:
                        this.game.load.spine('yp_splash', Fabrique.Utils.ASSET_LOCATION + 'spine/yp_splash.json');
                        this.game.load.atlas('yp_atlas', Fabrique.Utils.ASSET_LOCATION + 'atlas/yp_atlas.png', Fabrique.Utils.ASSET_LOCATION + 'atlas/yp_atlas.json');
                        break;
                    case Fabrique.BrandingDomain.Admeen:
                        this.game.load.atlas('admeen_atlas', Fabrique.Utils.ASSET_LOCATION + 'atlas/admeen_atlas.png', Fabrique.Utils.ASSET_LOCATION + 'atlas/admeen_atlas.json');
                        break;
                    default:
                    case Fabrique.BrandingDomain.Kizi:
                        this.game.load.image('kizi_twist', Fabrique.Utils.ASSET_LOCATION + 'images/kizi_twist.png');
                        this.game.load.image('kizi_button', Fabrique.Utils.ASSET_LOCATION + 'images/kizi_button.png');
                        this.game.load.image('kizi_logo', Fabrique.Utils.ASSET_LOCATION + 'images/kizi_logo.png');
                        this.game.load.spine('kizi_skeleton', Fabrique.Utils.ASSET_LOCATION + 'spine/kizi_skeleton.json');
                        break;
                    case Fabrique.BrandingDomain.Bild:
                        this.game.load.image('bild_play', Fabrique.Utils.ASSET_LOCATION + 'images/bild_btn_play.png');
                        this.game.load.image('bild_logo', Fabrique.Utils.ASSET_LOCATION + 'images/branding_logo_bild.png');
                        this.game.add.existing(this.background);
                        break;
                    case Fabrique.BrandingDomain.Funnygames:
                        this.game.load.image('fgs_logo', Fabrique.Utils.ASSET_LOCATION + 'images/fgs_logo.png');
                        this.game.load.spritesheet('fgs_play', Fabrique.Utils.ASSET_LOCATION + 'images/fgs_btn_play.png', 130, 130);
                        this.game.load.spine('fgs_monster_1', Fabrique.Utils.ASSET_LOCATION + 'spine/fgs_monster_1.json');
                        this.game.load.spine('fgs_monster_2', Fabrique.Utils.ASSET_LOCATION + 'spine/fgs_monster_2.json');
                        this.game.load.spine('fgs_monster_3', Fabrique.Utils.ASSET_LOCATION + 'spine/fgs_monster_3.json');
                        if (this.game.device.iOS) {
                            this.game.load.audio('fg', [Fabrique.Utils.ASSET_LOCATION + 'sound/fgs_intro.m4a']);
                        }
                        else {
                            this.game.load.audio('fg', [Fabrique.Utils.ASSET_LOCATION + 'sound/fgs_intro.ogg', Fabrique.Utils.ASSET_LOCATION + 'sound/fgs_intro.mp3']);
                        }
                        break;
                }
            };
            SplashPreloader.prototype.getScale = function () {
                if (!this.game.device.desktop) {
                    if (this.game.width < this.game.height) {
                        return (this.game.width / 6 * 4) / SplashScreen.FunnyGames.IdealWidth;
                    }
                    else {
                        return (this.game.width / 6 * 3) / SplashScreen.FunnyGames.IdealWidth;
                    }
                }
                else {
                    if (this.game.width < SplashScreen.FunnyGames.IdealWidth * 1.5) {
                        return (this.game.width / 6 * 4) / SplashScreen.FunnyGames.IdealWidth;
                    }
                }
                return 1;
            };
            SplashPreloader.prototype.loadUpdate = function () {
                this.background.update();
            };
            SplashPreloader.prototype.update = function () {
                this.background.update();
            };
            SplashPreloader.prototype.resize = function () {
                this.scaleFactor = this.getScale();
                this.background.resize(this.scaleFactor);
            };
            SplashPreloader.prototype.shutdown = function () {
                this.game.scale.onSizeChange.remove(this.resize, this);
                this.world.remove(this.background);
            };
            SplashPreloader.prototype.create = function () {
                switch (Fabrique.Utils.getBrandingDomain()) {
                    case Fabrique.BrandingDomain.Spele:
                        this.game.state.add(SplashScreen.Spele.Name, SplashScreen.Spele);
                        this.game.state.start(SplashScreen.Spele.Name, true, false, this.config, this.background);
                        break;
                    case Fabrique.BrandingDomain.Neutral:
                        this.game.state.add(SplashScreen.Neutral.Name, SplashScreen.Neutral);
                        this.game.state.start(SplashScreen.Neutral.Name, true, false, this.config, this.background);
                        break;
                    case Fabrique.BrandingDomain.PlayCell:
                        this.game.state.add(SplashScreen.PlayCell.Name, SplashScreen.PlayCell);
                        this.game.state.start(SplashScreen.PlayCell.Name, true, false, this.config, this.background);
                        break;
                    case Fabrique.BrandingDomain.GameCell:
                        this.game.state.add(SplashScreen.GameCell.Name, SplashScreen.GameCell);
                        this.game.state.start(SplashScreen.GameCell.Name, true, false, this.config, this.background);
                        break;
                    case Fabrique.BrandingDomain.Spil:
                        this.game.state.add(SplashScreen.Spil.Name, SplashScreen.Spil);
                        this.game.state.start(SplashScreen.Spil.Name, true, false, this.config, this.background);
                        break;
                    case Fabrique.BrandingDomain.Admeen:
                        this.game.state.add(SplashScreen.Admeen.Name, SplashScreen.Admeen);
                        this.game.state.start(SplashScreen.Admeen.Name, true, false, this.config, this.background);
                        break;
                    case Fabrique.BrandingDomain.Yepi:
                        this.game.state.add(SplashScreen.Yepi.Name, SplashScreen.Yepi);
                        this.game.state.start(SplashScreen.Yepi.Name, true, false, this.config, this.background);
                        break;
                    default:
                    case Fabrique.BrandingDomain.Kizi:
                        this.game.state.add(SplashScreen.Kizi.Name, SplashScreen.Kizi);
                        this.game.state.start(SplashScreen.Kizi.Name, true, false, this.config, this.background);
                        break;
                    case Fabrique.BrandingDomain.Bild:
                        this.game.state.add(SplashScreen.Bild.Name, SplashScreen.Bild);
                        this.game.state.start(SplashScreen.Bild.Name, true, false, this.config, this.background);
                        break;
                    case Fabrique.BrandingDomain.Funnygames:
                        this.game.state.add(SplashScreen.FunnyGames.Name, SplashScreen.FunnyGames);
                        this.game.state.start(SplashScreen.FunnyGames.Name, true, false, this.config, this.background);
                        break;
                }
            };
            return SplashPreloader;
        }(Phaser.State));
        SplashPreloader.Name = 'splashloader';
        SplashScreen.SplashPreloader = SplashPreloader;
    })(SplashScreen = Fabrique.SplashScreen || (Fabrique.SplashScreen = {}));
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var SplashScreen;
    (function (SplashScreen) {
        var Admeen = (function (_super) {
            __extends(Admeen, _super);
            function Admeen() {
                var _this = _super.call(this) || this;
                _this.name = Admeen.Name;
                _this.scaleFactor = 1;
                _this.created = false;
                _this.preloadReady = false;
                _this.clicked = false;
                _this.dotText = '.';
                _this.ts = 0;
                return _this;
            }
            Admeen.prototype.init = function (config, background) {
                this.config = config;
                this.background = background;
                this.game.scale.onSizeChange.add(this.resize, this);
            };
            Admeen.prototype.preload = function () {
                this.game.add.existing(this.background);
                this.createObjects();
                this.scaleFactor = this.getScale();
                this.resizeObjects();
                this.startAnimation();
                this.game.load.onLoadStart.add(this.onPreloadStart, this);
                this.game.load.onFileComplete.add(this.onPreloadedFile, this);
                this.game.load.onLoadComplete.add(this.onPreloadEnd, this);
                this.config.preloadHandler();
                if (this.game.load.totalQueuedFiles() === 0) {
                    this.onPreloadEnd();
                }
            };
            Admeen.prototype.onPreloadStart = function () {
                this.preloadText.setText('Loading');
            };
            Admeen.prototype.onPreloadedFile = function () {
                if (this.dotText.length >= 3) {
                    this.dotText = '.';
                }
                else {
                    this.dotText += '.';
                }
                this.preloadText.setText('Loading ' + this.dotText);
            };
            Admeen.prototype.onPreloadEnd = function () {
                this.preloadReady = true;
                this.game.input.onUp.add(this.handler, this);
                this.animateButton();
            };
            Admeen.prototype.createObjects = function () {
                this.bgImage = this.game.add.tileSprite(this.game.width / 2, this.game.height / 2, 853, 612, 'admeen_atlas', 'bg_pattern');
                this.bgImage.pivot.set(853 / 2, 612 / 2);
                this.gradientBitmap = this.game.make.bitmapData(1, 1);
                this.bgGradientOverlay = this.game.add.sprite(0, 0, this.gradientBitmap);
                this.logo = this.game.add.image(0, 0, 'admeen_atlas', 'mascotte');
                this.logo.anchor.set(0.5, 0.7);
                this.playButton = this.game.add.button(this.game.width / 2, this.game.height * .75, 'admeen_atlas', this.handler, this, 'btn', 'btn', 'btn', 'btn');
                this.playButton.anchor.set(0.5);
                this.playButton.visible = false;
                this.created = true;
                this.preloadText = this.game.add.text(this.game.width / 2, this.game.height / 2 * .75, '', {
                    font: 'Arial',
                    fontSize: 40,
                    fill: '#ffffff',
                    fontWeight: 'bold'
                });
                this.preloadText.anchor.set(0.5);
            };
            Admeen.prototype.resizeObjects = function () {
                if (!this.created) {
                    return;
                }
                var width = (this.game.width < 1) ? 1 : this.game.width, height = (this.game.height < 1) ? 1 : this.game.height;
                this.logo.scale.set(this.scaleFactor);
                this.logo.y = this.game.height * .4;
                this.logo.x = this.game.width / 2;
                this.bgImage.width = 853 * this.scaleFactor;
                this.bgImage.height = 612 * this.scaleFactor;
                this.bgImage.y = this.game.height / 2;
                this.bgImage.x = this.game.width / 2;
                this.bgImage.pivot.set(853 * this.scaleFactor / 2, 612 * this.scaleFactor / 2);
                this.gradientBitmap.resize(width, height);
                var grd = this.gradientBitmap.context.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, height * .5);
                grd.addColorStop(0, "rgba(66, 103, 178, 0)");
                grd.addColorStop(1, "rgba(66, 103, 178, 1)");
                this.gradientBitmap.context.fillStyle = grd;
                this.gradientBitmap.context.clearRect(0, 0, width, height);
                this.gradientBitmap.context.fillRect(0, 0, width, height);
                this.preloadText.x = this.game.width / 2;
                this.preloadText.y = this.game.height * .75;
                this.preloadText.scale.set(this.scaleFactor);
                if (!Fabrique.Utils.isOnDevice(this.game)) {
                    this.playButton.scale.set(0.6 * this.scaleFactor);
                    this.playButton.x = this.game.width / 2;
                    this.playButton.y = this.game.height * .75;
                }
            };
            Admeen.prototype.handler = function (pointer, event) {
                if (this.clicked || event.type === 'mouseout') {
                    return;
                }
                this.clicked = true;
                this.game.tweens.remove(this.buttonTween);
                this.game.camera.fade(0x000000, 250);
                var t = this.game.add.tween(this.playButton.scale);
                t.to({ x: 0, y: 0 }, 250, Phaser.Easing.Back.In).start();
                if (this.config.mobilePlayClickhandler !== undefined) {
                    this.config.mobilePlayClickhandler();
                }
                else {
                    this.game.state.start(this.config.nextState);
                }
                this.game.input.onUp.remove(this.handler, this);
            };
            Admeen.prototype.getScale = function () {
                return 1;
            };
            Admeen.prototype.startAnimation = function () {
            };
            Admeen.prototype.animateButton = function () {
                if (Fabrique.Utils.isOnDevice(this.game)) {
                    return;
                }
                this.preloadText.visible = false;
                this.game.tweens.remove(this.buttonTween);
                this.playButton.scale.set(this.scaleFactor);
                this.playButton.visible = true;
                this.buttonTween = this.game.add.tween(this.playButton.scale);
                this.buttonTween.to({ x: 1.14 * this.scaleFactor, y: 1.14 * this.scaleFactor }, 420, Phaser.Easing.Quadratic.InOut, true, 500);
                this.buttonTween.yoyo(true).onComplete.add(this.animateButton, this);
                this.buttonTween.start();
            };
            Admeen.prototype.update = function () {
                this.background.update();
            };
            Admeen.prototype.resize = function () {
                this.scaleFactor = this.getScale();
                this.background.resize(this.scaleFactor);
                this.resizeObjects();
                if (this.created && this.preloadReady) {
                    this.animateButton();
                }
            };
            Admeen.prototype.shutdown = function () {
                this.game.scale.onSizeChange.remove(this.resize, this);
                this.game.load.onLoadStart.remove(this.onPreloadStart, this);
                this.game.load.onFileComplete.remove(this.onPreloadedFile, this);
                this.game.load.onLoadComplete.remove(this.onPreloadEnd, this);
                this.logo.destroy(true);
                this.playButton.destroy(true);
                this.bgImage.destroy(true);
                this.background.destroy(true);
                this.logo = null;
                this.bgImage = null;
                this.playButton = null;
                this.background = null;
                this.game.state.remove(SplashScreen.Preloader.Name);
                this.game.state.remove(SplashScreen.SplashPreloader.Name);
                this.game.state.remove(this.name);
            };
            return Admeen;
        }(Phaser.State));
        Admeen.Name = 'admeenSplashScreen';
        Admeen.IdealWidth = 400;
        Admeen.MaxDots = 3;
        SplashScreen.Admeen = Admeen;
    })(SplashScreen = Fabrique.SplashScreen || (Fabrique.SplashScreen = {}));
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var SplashScreen;
    (function (SplashScreen) {
        var Bild = (function (_super) {
            __extends(Bild, _super);
            function Bild() {
                var _this = _super.call(this) || this;
                _this.name = Bild.Name;
                _this.scaleFactor = 1;
                _this.created = false;
                _this.preloadReady = false;
                _this.clicked = false;
                _this.preloadTexts = [];
                _this.tId = 0;
                return _this;
            }
            Bild.prototype.init = function (config, background) {
                this.config = config;
                this.background = background;
                this.game.scale.onSizeChange.add(this.resize, this);
            };
            Bild.prototype.preload = function () {
                this.game.add.existing(this.background);
                this.createObjects();
                this.scaleFactor = this.getScale();
                this.resizeObjects();
                this.startAnimation();
                this.game.load.onLoadStart.add(this.onPreloadStart, this);
                this.game.load.onFileComplete.add(this.onPreloadedFile, this);
                this.game.load.onLoadComplete.add(this.onPreloadEnd, this);
                this.config.preloadHandler();
                if (this.game.load.totalQueuedFiles() === 0) {
                    this.onPreloadEnd();
                }
            };
            Bild.prototype.onPreloadStart = function () {
            };
            Bild.prototype.onPreloadedFile = function () {
            };
            Bild.prototype.onPreloadEnd = function () {
                this.preloadReady = true;
                this.loadBack.visible = false;
                this.loadBar.visible = false;
                this.game.input.onUp.add(this.handler, this);
                this.animateButton();
            };
            Bild.prototype.createObjects = function () {
                this.logo = this.game.add.sprite(this.game.width / 2, this.game.height / 2 - 100, 'bild_logo');
                this.logo.anchor.set(0.5);
                this.logo.scale.set(0.8);
                Bild.IdealWidth = this.logo.getBounds().width;
                var gxs = this.game.make.graphics(0, 0);
                gxs.beginFill(0xFFFFFF, 0.5)
                    .drawRect(0, 0, 350, 20)
                    .endFill();
                this.loadBack = this.game.add.sprite(this.game.width / 2, this.game.height / 2 + 100, gxs.generateTexture());
                this.loadBack.anchor.set(0.5);
                var gx = this.game.make.graphics(0, 0);
                gx.beginFill(0xFFFFFF, 1)
                    .drawRect(0, 0, 350, 20)
                    .endFill();
                this.loadBar = this.game.add.sprite(this.game.width / 2 - 175, this.game.height / 2 + 100, gx.generateTexture());
                this.loadBar.anchor.set(0, 0.5);
                this.load.setPreloadSprite(this.loadBar);
                this.playButton = this.game.add.button(this.game.width / 2, this.game.height / 2 + 200, 'bild_play', this.handler, this);
                this.playButton.anchor.set(0.5);
                this.playButton.scale.set(this.scaleFactor);
                this.playButton.visible = false;
                this.created = true;
            };
            Bild.prototype.resizeObjects = function () {
                if (!this.created) {
                    return;
                }
                this.logo.scale.set(0.8 * this.scaleFactor);
                this.logo.y = this.game.height / 2 - 100 * this.scaleFactor;
                this.logo.x = this.game.width / 2;
                if (!Fabrique.Utils.isOnDevice(this.game)) {
                    this.playButton.x = this.game.width / 2;
                    this.playButton.y = this.game.height / 2 + 200 * this.scaleFactor;
                }
            };
            Bild.prototype.handler = function (pointer, event) {
                if (this.clicked || event.type === 'mouseout') {
                    return;
                }
                this.clicked = true;
                this.game.tweens.remove(this.buttonTween);
                this.game.camera.fade(0x000000, 250);
                var t = this.game.add.tween(this.playButton.scale);
                t.to({ x: 0, y: 0 }, 250, Phaser.Easing.Back.In).start();
                if (this.config.mobilePlayClickhandler !== undefined) {
                    this.config.mobilePlayClickhandler();
                }
                else {
                    this.game.state.start(this.config.nextState);
                }
                this.game.input.onUp.remove(this.handler, this);
            };
            Bild.prototype.getScale = function () {
                if (!Fabrique.Utils.isOnDevice(this.game)) {
                    if (this.game.width < this.game.height) {
                        return (this.game.width / 6 * 4) / Bild.IdealWidth;
                    }
                    else {
                        return (this.game.width / 6 * 3) / Bild.IdealWidth;
                    }
                }
                else {
                    if (this.game.width < Bild.IdealWidth * 1.5) {
                        return (this.game.width / 6 * 4) / Bild.IdealWidth;
                    }
                }
                return 1;
            };
            Bild.prototype.startAnimation = function () {
            };
            Bild.prototype.animateButton = function () {
                if (Fabrique.Utils.isOnDevice(this.game)) {
                    return;
                }
                this.game.tweens.remove(this.buttonTween);
                this.playButton.scale.set(this.scaleFactor);
                this.playButton.visible = true;
                this.buttonTween = this.game.add.tween(this.playButton.scale);
                this.buttonTween.to({ x: 1.14 * this.scaleFactor, y: 1.14 * this.scaleFactor }, 420, Phaser.Easing.Quadratic.InOut, true, 500);
                this.buttonTween.yoyo(true).onComplete.add(this.animateButton, this);
                this.buttonTween.start();
            };
            Bild.prototype.update = function () {
                this.background.update();
            };
            Bild.prototype.loadUpdate = function () {
                this.background.update();
            };
            Bild.prototype.resize = function () {
                this.scaleFactor = this.getScale();
                this.background.resize(this.scaleFactor);
                this.resizeObjects();
                if (this.created && this.preloadReady) {
                    this.animateButton();
                }
            };
            Bild.prototype.shutdown = function () {
                _super.prototype.shutdown.call(this);
                this.logo.destroy(true);
                this.loadBack.destroy(true);
                this.loadBar.destroy(true);
                this.playButton.destroy(true);
                this.background.destroy(true);
                this.logo = null;
                this.loadBack = null;
                this.loadBar = null;
                this.playButton = null;
                this.background = null;
                this.config = null;
                this.game.scale.onSizeChange.remove(this.resize, this);
                this.game.load.onLoadStart.remove(this.onPreloadStart, this);
                this.game.load.onFileComplete.remove(this.onPreloadedFile, this);
                this.game.load.onLoadComplete.remove(this.onPreloadEnd, this);
                this.game.state.remove(SplashScreen.Preloader.Name);
                this.game.state.remove(SplashScreen.SplashPreloader.Name);
                this.game.state.remove(this.name);
            };
            return Bild;
        }(Phaser.State));
        Bild.Name = 'bildSplashScreen';
        Bild.IdealWidth = 463;
        Bild.MaxDots = 3;
        SplashScreen.Bild = Bild;
    })(SplashScreen = Fabrique.SplashScreen || (Fabrique.SplashScreen = {}));
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var SplashScreen;
    (function (SplashScreen) {
        var FunnyGames = (function (_super) {
            __extends(FunnyGames, _super);
            function FunnyGames() {
                var _this = _super.call(this) || this;
                _this.name = FunnyGames.Name;
                _this.scaleFactor = 1;
                _this.created = false;
                _this.preloadReady = false;
                _this.clicked = false;
                _this.preloadTexts = [
                    'Loading images',
                    'Loading music',
                    'Loading sound effects',
                    'Calculating Pi'
                ];
                _this.dots = 1;
                _this.dotText = '.';
                _this.tId = 0;
                return _this;
            }
            FunnyGames.prototype.init = function (config, background) {
                this.config = config;
                this.background = background;
                if (this.config.preloadTexts) {
                    this.preloadTexts = this.config.preloadTexts;
                }
                this.game.scale.onSizeChange.add(this.resize, this);
            };
            FunnyGames.prototype.preload = function () {
                this.game.add.existing(this.background);
                this.createObjects();
                this.scaleFactor = this.getScale();
                this.resizeObjects();
                this.startAnimation();
                this.game.load.onLoadStart.add(this.onPreloadStart, this);
                this.game.load.onFileComplete.add(this.onPreloadedFile, this);
                this.game.load.onLoadComplete.add(this.onPreloadEnd, this);
                this.config.preloadHandler();
                if (this.game.load.totalQueuedFiles() === 0) {
                    this.onPreloadEnd();
                }
            };
            FunnyGames.prototype.onPreloadStart = function () {
                this.t = Date.now();
                this.preloadText.setText(this.preloadTexts[this.tId]);
            };
            FunnyGames.prototype.onPreloadedFile = function () {
                if (Date.now() - this.t > 1000) {
                    this.t = Date.now();
                    this.tId++;
                    if (this.tId >= this.preloadTexts.length) {
                        this.tId = 0;
                    }
                }
                if (this.dotText.length >= 3) {
                    this.dotText = '.';
                }
                else {
                    this.dotText += '.';
                }
                this.preloadText.setText(this.preloadTexts[this.tId] + this.dotText);
            };
            FunnyGames.prototype.onPreloadEnd = function () {
                this.preloadReady = true;
                this.preloadText.visible = false;
                this.game.input.onUp.add(this.handler, this);
                this.animateButton();
            };
            FunnyGames.prototype.createObjects = function () {
                this.monster1 = this.game.add.spine(0, 0, 'fgs_monster_1');
                this.monster1.setAnimationByName(0, "idle", true);
                this.monster2 = this.game.add.spine(0, 0, 'fgs_monster_2');
                this.monster2.setAnimationByName(0, "idle", true);
                this.monster3 = this.game.add.spine(0, 0, 'fgs_monster_3');
                this.monster3.setAnimationByName(0, "idle", true);
                this.preloadText = this.game.add.text(this.game.width / 2, this.game.height / 2 + 230, '', {
                    font: 'Arial',
                    fontSize: 40,
                    fill: '#ffffff',
                    fontWeight: 'bold'
                });
                this.preloadText.anchor.set(0.5);
                this.logo = this.game.add.image(0, 0, 'fgs_logo');
                this.logo.anchor.set(0.5);
                FunnyGames.IdealWidth = this.logo.getBounds().width * 1.5;
                this.playButton = this.game.add.button(this.game.width / 2, this.game.height / 2 + 230 * this.scaleFactor, 'fgs_play', this.handler, this, 0, 0, 1, 0);
                this.playButton.anchor.set(0.5);
                this.playButton.scale.set(this.scaleFactor);
                this.playButton.visible = false;
                this.created = true;
            };
            FunnyGames.prototype.handler = function (pointer, event) {
                if (this.clicked || event.type === 'mouseout') {
                    return;
                }
                this.clicked = true;
                this.game.tweens.remove(this.buttonTween);
                this.game.camera.fade(0x000000, 250);
                var t = this.game.add.tween(this.playButton.scale);
                t.to({ x: 0, y: 0 }, 250, Phaser.Easing.Back.In).start();
                if (this.config.mobilePlayClickhandler !== undefined) {
                    this.config.mobilePlayClickhandler();
                }
                else {
                    this.game.state.start(this.config.nextState);
                }
                this.game.input.onUp.remove(this.handler, this);
            };
            FunnyGames.prototype.resizeObjects = function () {
                if (!this.created) {
                    return;
                }
                this.logo.scale.set(1.5 * this.scaleFactor);
                this.logo.y = this.game.height / 2 + 70 * this.scaleFactor;
                this.logo.x = this.game.width / 2;
                this.monster1.x = this.game.width / 2 + 40 * this.scaleFactor;
                this.monster1.y = this.game.height / 2 - 10 * this.scaleFactor;
                this.monster1.scale.set(0.4 * this.scaleFactor);
                this.monster2.x = this.game.width / 2 + 190 * this.scaleFactor;
                this.monster2.y = this.game.height / 2 - 10 * this.scaleFactor;
                this.monster2.scale.set(0.4 * this.scaleFactor);
                this.monster3.x = this.game.width / 2 - 140 * this.scaleFactor;
                this.monster3.y = this.game.height / 2 - 10 * this.scaleFactor;
                this.monster3.scale.set(0.4 * this.scaleFactor);
                this.preloadText.x = this.game.width / 2;
                this.preloadText.y = this.game.height / 2 + 230 * this.scaleFactor;
                this.preloadText.scale.set(this.scaleFactor);
                this.playButton.x = this.game.width / 2;
                this.playButton.y = this.game.height / 2 + 230 * this.scaleFactor;
            };
            FunnyGames.prototype.getScale = function () {
                if (!Fabrique.Utils.isOnDevice(this.game)) {
                    if (this.game.width < this.game.height) {
                        return (this.game.width / 6 * 4) / FunnyGames.IdealWidth;
                    }
                    else {
                        return (this.game.width / 6 * 3) / FunnyGames.IdealWidth;
                    }
                }
                else {
                    if (this.game.width < FunnyGames.IdealWidth * 1.5) {
                        return (this.game.width / 6 * 4) / FunnyGames.IdealWidth;
                    }
                }
                return 1;
            };
            FunnyGames.prototype.startAnimation = function () {
                if (!this.game.sound.touchLocked) {
                    this.game.sound.play('fg');
                }
                var t = this.game.add.tween(this.logo.scale);
                t.to({ x: 1.2 * this.scaleFactor, y: 1.2 * this.scaleFactor }, 100);
                t.to({ x: 1.5 * this.scaleFactor, y: 1.5 * this.scaleFactor }, 450, Phaser.Easing.Back.InOut);
                t.start();
            };
            FunnyGames.prototype.animateButton = function () {
                if (this.config.showPlayButton === false) {
                    return this.handler(this.game.input.pointer1, { type: 'mousedown' });
                }
                this.game.tweens.remove(this.buttonTween);
                this.playButton.scale.set(this.scaleFactor);
                this.playButton.visible = true;
                this.buttonTween = this.game.add.tween(this.playButton.scale);
                this.buttonTween.to({ x: 1.14 * this.scaleFactor, y: 1.14 * this.scaleFactor }, 420, Phaser.Easing.Quadratic.InOut, true, 500);
                this.buttonTween.yoyo(true).onComplete.add(this.animateButton, this);
                this.buttonTween.start();
            };
            FunnyGames.prototype.update = function () {
                this.background.update();
            };
            FunnyGames.prototype.loadUpdate = function () {
                this.background.update();
            };
            FunnyGames.prototype.resize = function () {
                this.scaleFactor = this.getScale();
                this.background.resize(this.scaleFactor);
                this.resizeObjects();
                if (this.created && this.preloadReady) {
                    this.animateButton();
                }
            };
            FunnyGames.prototype.shutdown = function () {
                _super.prototype.shutdown.call(this);
                this.logo.destroy(true);
                this.monster1.destroy(true);
                this.monster2.destroy(true);
                this.monster3.destroy(true);
                this.playButton.destroy(true);
                this.background.destroy(true);
                this.preloadText.destroy(true);
                this.logo = null;
                this.monster1 = null;
                this.monster2 = null;
                this.monster3 = null;
                this.playButton = null;
                this.background = null;
                this.preloadText = null;
                this.config = null;
                this.game.scale.onSizeChange.remove(this.resize, this);
                this.game.load.onLoadStart.remove(this.onPreloadStart, this);
                this.game.load.onFileComplete.remove(this.onPreloadedFile, this);
                this.game.load.onLoadComplete.remove(this.onPreloadEnd, this);
                this.game.state.remove(SplashScreen.Preloader.Name);
                this.game.state.remove(SplashScreen.SplashPreloader.Name);
                this.game.state.remove(this.name);
            };
            return FunnyGames;
        }(Phaser.State));
        FunnyGames.Name = 'funnySplashScreen';
        FunnyGames.IdealWidth = 463;
        FunnyGames.MaxDots = 3;
        SplashScreen.FunnyGames = FunnyGames;
    })(SplashScreen = Fabrique.SplashScreen || (Fabrique.SplashScreen = {}));
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var SplashScreen;
    (function (SplashScreen) {
        var GameCell = (function (_super) {
            __extends(GameCell, _super);
            function GameCell() {
                var _this = _super.call(this) || this;
                _this.name = GameCell.Name;
                _this.scaleFactor = 1;
                _this.created = false;
                _this.preloadReady = false;
                _this.clicked = false;
                _this.preloadTexts = [
                    'Loading images',
                    'Loading music',
                    'Loading sound effects',
                    'Calculating Pi'
                ];
                _this.dots = 1;
                _this.dotText = '.';
                _this.tId = 0;
                return _this;
            }
            GameCell.prototype.init = function (config, background) {
                this.config = config;
                this.background = background;
                if (this.config.preloadTexts) {
                    this.preloadTexts = this.config.preloadTexts;
                }
                this.game.scale.onSizeChange.add(this.resize, this);
            };
            GameCell.prototype.preload = function () {
                this.game.add.existing(this.background);
                this.createObjects();
                this.scaleFactor = this.getScale();
                this.resizeObjects();
                this.startAnimation();
                this.game.load.onLoadStart.add(this.onPreloadStart, this);
                this.game.load.onFileComplete.add(this.onPreloadedFile, this);
                this.game.load.onLoadComplete.add(this.onPreloadEnd, this);
                this.config.preloadHandler();
                if (this.game.load.totalQueuedFiles() === 0) {
                    this.onPreloadEnd();
                }
            };
            GameCell.prototype.onPreloadStart = function () {
                this.t = Date.now();
                this.preloadText.setText(this.preloadTexts[this.tId]);
            };
            GameCell.prototype.onPreloadedFile = function () {
                if (Date.now() - this.t > 1000) {
                    this.t = Date.now();
                    this.tId++;
                    if (this.tId >= this.preloadTexts.length) {
                        this.tId = 0;
                    }
                }
                if (this.dotText.length >= 3) {
                    this.dotText = '.';
                }
                else {
                    this.dotText += '.';
                }
                this.preloadText.setText(this.preloadTexts[this.tId] + this.dotText);
            };
            GameCell.prototype.onPreloadEnd = function () {
                this.preloadReady = true;
                this.preloadText.visible = false;
                this.game.input.onUp.add(this.handler, this);
                this.animateButton();
            };
            GameCell.prototype.createObjects = function () {
                this.twirl = this.game.add.image(this.game.width / 2, this.game.height / 2, 'gamecell_atlas', 'gamecell_bg_pattern');
                this.twirl.scale.setTo(2, 2);
                this.twirl.anchor.set(0.5);
                this.createOverlay();
                this.logoSpine = this.game.add.spine(0, 0, 'splash_gamecell');
                this.logoSpine.setAnimationByName(0, 'idle', true);
                this.preloadText = this.game.add.text(this.game.width / 2, this.game.height / 2 + 230, '', {
                    font: 'Arial',
                    fontSize: 40,
                    fill: '#ffffff',
                    fontWeight: 'bold'
                });
                this.preloadText.anchor.set(0.5);
                this.logo = this.game.add.image(0, 0, 'gamecell_atlas', 'gamecell_logo');
                this.logo.anchor.set(0.5);
                GameCell.IdealWidth = this.logo.getBounds().width * 1.5;
                this.playButton = this.game.add.button(this.game.width / 2, this.game.height * .85, 'gamecell_atlas', this.handler, this, 'gamecell_btn_play', 'gamecell_btn_play', 'gamecell_btn_play', 'gamecell_btn_play');
                this.playButton.anchor.set(0.5);
                this.playButton.scale.set(this.scaleFactor);
                this.playButton.visible = false;
                this.created = true;
            };
            GameCell.prototype.createOverlay = function () {
                this.gradientBitmap = this.game.make.bitmapData(1, 1);
                this.gradient = this.game.make.sprite(0, 0, this.gradientBitmap);
                this.game.add.existing(this.gradient);
            };
            GameCell.prototype.handler = function (pointer, event) {
                if (this.clicked || event.type === 'mouseout') {
                    return;
                }
                this.clicked = true;
                this.game.tweens.remove(this.buttonTween);
                this.game.camera.fade(0x000000, 250);
                var t = this.game.add.tween(this.playButton.scale);
                t.to({ x: 0, y: 0 }, 250, Phaser.Easing.Back.In).start();
                if (this.config.mobilePlayClickhandler !== undefined) {
                    this.config.mobilePlayClickhandler();
                }
                else {
                    this.game.state.start(this.config.nextState);
                }
                this.game.input.onUp.remove(this.handler, this);
            };
            GameCell.prototype.resizeObjects = function () {
                if (!this.created) {
                    return;
                }
                this.gradientBitmap.resize(this.game.width, this.game.height);
                this.gradientBitmap.context.clearRect(0, 0, this.game.width, this.game.height);
                var grd = this.gradientBitmap.context.createRadialGradient(this.game.width / 2, this.game.height / 2, 0, this.game.width / 2, this.game.height / 2, this.game.height / 2);
                grd.addColorStop(0, 'rgb(8, 8, 54)');
                grd.addColorStop(1, 'rgba(8, 8, 54, 0)');
                this.gradientBitmap.context.fillStyle = grd;
                this.gradientBitmap.context.fillRect(0, 0, this.game.width, this.game.height);
                this.logo.scale.set(this.scaleFactor * .5);
                this.logo.y = this.game.height * .2;
                this.logo.x = this.game.width / 2;
                this.logoSpine.scale.set(this.scaleFactor);
                this.logoSpine.autoUpdateTransform();
                this.logoSpine.x = this.game.width / 2;
                this.logoSpine.y = this.game.height / 2;
                this.preloadText.x = this.game.width / 2;
                this.preloadText.y = this.game.height * .85;
                this.preloadText.scale.set(this.scaleFactor);
                this.playButton.x = this.game.width / 2;
                this.playButton.y = this.game.height * .85;
                this.twirl.position.set(this.game.width / 2, this.game.height / 2);
            };
            GameCell.prototype.getScale = function () {
                if (!Fabrique.Utils.isOnDevice(this.game)) {
                    if (this.game.width < this.game.height) {
                        return (this.game.width) / GameCell.IdealWidth;
                    }
                    else {
                        return (this.game.width / 6 * 3) / GameCell.IdealWidth;
                    }
                }
                else {
                    if (this.game.width < GameCell.IdealWidth * 1.5) {
                        return (this.game.width / 6 * 4) / GameCell.IdealWidth;
                    }
                }
                return 1;
            };
            GameCell.prototype.startAnimation = function () {
                var t = this.game.add.tween(this.logo.scale);
                t.to({ x: this.scaleFactor * .6, y: this.scaleFactor * .6 }, 100);
                t.to({ x: this.scaleFactor * .75, y: this.scaleFactor * .75 }, 450, Phaser.Easing.Back.InOut);
                t.start();
            };
            GameCell.prototype.animateButton = function () {
                if (this.config.showPlayButton === false) {
                    return this.handler(this.game.input.pointer1, { type: 'mousedown' });
                }
                this.game.tweens.remove(this.buttonTween);
                this.playButton.scale.set(this.scaleFactor);
                this.playButton.visible = true;
                this.buttonTween = this.game.add.tween(this.playButton.scale);
                this.buttonTween.to({ x: 1.14 * this.scaleFactor, y: 1.14 * this.scaleFactor }, 420, Phaser.Easing.Quadratic.InOut, true, 500);
                this.buttonTween.yoyo(true).onComplete.add(this.animateButton, this);
                this.buttonTween.start();
            };
            GameCell.prototype.update = function () {
                this.background.update();
                this.twirl.scale.x += 0.01;
                this.twirl.scale.y += 0.01;
                if (this.twirl.scale.x > 2.8) {
                    this.twirl.scale.x = 2;
                    this.twirl.scale.y = 2;
                }
            };
            GameCell.prototype.loadUpdate = function () {
                this.background.update();
            };
            GameCell.prototype.resize = function () {
                this.scaleFactor = this.getScale();
                this.background.resize(this.scaleFactor);
                this.resizeObjects();
                if (this.created && this.preloadReady) {
                    this.animateButton();
                }
            };
            GameCell.prototype.shutdown = function () {
                _super.prototype.shutdown.call(this);
                this.gradientBitmap.destroy();
                this.gradient.destroy(true);
                this.gradientBitmap = null;
                this.gradient = null;
                this.logo.destroy(true);
                this.logoSpine.destroy(true);
                this.playButton.destroy(true);
                this.background.destroy(true);
                this.preloadText.destroy(true);
                this.logo = null;
                this.logoSpine = null;
                this.playButton = null;
                this.background = null;
                this.preloadText = null;
                this.config = null;
                this.game.scale.onSizeChange.remove(this.resize, this);
                this.game.load.onLoadStart.remove(this.onPreloadStart, this);
                this.game.load.onFileComplete.remove(this.onPreloadedFile, this);
                this.game.load.onLoadComplete.remove(this.onPreloadEnd, this);
                this.game.state.remove(SplashScreen.Preloader.Name);
                this.game.state.remove(SplashScreen.SplashPreloader.Name);
                this.game.state.remove(this.name);
            };
            return GameCell;
        }(Phaser.State));
        GameCell.Name = 'GameCell';
        GameCell.IdealWidth = 860;
        GameCell.MaxDots = 3;
        SplashScreen.GameCell = GameCell;
    })(SplashScreen = Fabrique.SplashScreen || (Fabrique.SplashScreen = {}));
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var SplashScreen;
    (function (SplashScreen) {
        var Kizi = (function (_super) {
            __extends(Kizi, _super);
            function Kizi() {
                var _this = _super.call(this) || this;
                _this.name = Kizi.Name;
                _this.scaleFactor = 1;
                _this.created = false;
                _this.preloadReady = false;
                _this.clicked = false;
                _this.preloadTexts = [
                    'Loading images',
                    'Loading music',
                    'Loading sound effects',
                    'Calculating Pi'
                ];
                _this.dotText = '.';
                _this.tId = 0;
                return _this;
            }
            Kizi.prototype.init = function (config, background) {
                this.config = config;
                this.background = background;
                if (this.config.preloadTexts) {
                    this.preloadTexts = this.config.preloadTexts;
                }
                this.game.scale.onSizeChange.add(this.resize, this);
            };
            Kizi.prototype.preload = function () {
                this.game.add.existing(this.background);
                this.createObjects();
                this.scaleFactor = this.getScale();
                this.resizeObjects();
                this.startAnimation();
                this.game.load.onLoadStart.add(this.onPreloadStart, this);
                this.game.load.onFileComplete.add(this.onPreloadedFile, this);
                this.game.load.onLoadComplete.add(this.onPreloadEnd, this);
                this.config.preloadHandler();
                if (this.game.load.totalQueuedFiles() === 0) {
                    this.onPreloadEnd();
                }
            };
            Kizi.prototype.onPreloadStart = function () {
                this.t = Date.now();
                this.preloadText.setText(this.preloadTexts[this.tId]);
            };
            Kizi.prototype.onPreloadedFile = function () {
                if (Date.now() - this.t > 1000) {
                    this.t = Date.now();
                    this.tId++;
                    if (this.tId >= this.preloadTexts.length) {
                        this.tId = 0;
                    }
                }
                if (this.dotText.length >= 3) {
                    this.dotText = '.';
                }
                else {
                    this.dotText += '.';
                }
                this.preloadText.setText(this.preloadTexts[this.tId] + this.dotText);
            };
            Kizi.prototype.onPreloadEnd = function () {
                this.preloadReady = true;
                this.preloadText.visible = false;
                this.game.input.onUp.add(this.handler, this);
                this.animateButton();
            };
            Kizi.prototype.createObjects = function () {
                this.twirl = this.game.add.image(this.game.width / 2, this.game.height / 2, 'kizi_twist');
                this.twirl.anchor.set(0.5);
                this.twirl.width = this.twirl.height = (this.game.width > this.game.height) ?
                    this.game.width : this.game.height;
                this.monster = this.game.add.spine(0, 0, 'kizi_skeleton');
                this.monster.setAnimationByName(0, 'idle', true);
                this.preloadText = this.game.add.text(this.game.width / 2, this.game.height / 2 + 230, '', {
                    font: 'Arial',
                    fontSize: 40,
                    fill: '#ffffff',
                    fontWeight: 'bold'
                });
                this.preloadText.anchor.set(0.5);
                this.logo = this.game.add.image(0, 0, 'kizi_logo');
                this.logo.anchor.set(0.5);
                Kizi.IdealWidth = this.logo.getBounds().width * 1.5;
                this.playButton = this.game.add.button(this.game.width / 2, this.game.height * .85, 'kizi_button', this.handler, this, 0, 0, 1, 0);
                this.playButton.anchor.set(0.5);
                this.playButton.scale.set(this.scaleFactor);
                this.playButton.visible = false;
                this.created = true;
            };
            Kizi.prototype.handler = function (pointer, event) {
                if (this.clicked || event.type === 'mouseout') {
                    return;
                }
                this.clicked = true;
                this.game.tweens.remove(this.buttonTween);
                this.game.camera.fade(0x000000, 250);
                var t = this.game.add.tween(this.playButton.scale);
                t.to({ x: 0, y: 0 }, 250, Phaser.Easing.Back.In).start();
                if (this.config.mobilePlayClickhandler !== undefined) {
                    this.config.mobilePlayClickhandler();
                }
                else {
                    this.game.state.start(this.config.nextState);
                }
                this.game.input.onUp.remove(this.handler, this);
            };
            Kizi.prototype.resizeObjects = function () {
                if (!this.created) {
                    return;
                }
                this.logo.scale.set(this.scaleFactor * .5);
                this.logo.y = this.game.height * .2;
                this.logo.x = this.game.width / 2;
                this.monster.scale.set(this.scaleFactor);
                this.monster.autoUpdateTransform();
                this.monster.x = this.game.width / 2;
                this.monster.y = this.game.height / 2 + this.monster.height * .6;
                this.preloadText.x = this.game.width / 2;
                this.preloadText.y = this.game.height * .85;
                this.preloadText.scale.set(this.scaleFactor);
                this.playButton.x = this.game.width / 2;
                this.playButton.y = this.game.height * .85;
                this.twirl.position.set(this.game.width / 2, this.game.height / 2);
            };
            Kizi.prototype.getScale = function () {
                if (!Fabrique.Utils.isOnDevice(this.game)) {
                    if (this.game.width < this.game.height) {
                        return (this.game.width) / Kizi.IdealWidth;
                    }
                    else {
                        return (this.game.width / 6 * 3) / Kizi.IdealWidth;
                    }
                }
                else {
                    if (this.game.width < Kizi.IdealWidth * 1.5) {
                        return (this.game.width / 6 * 4) / Kizi.IdealWidth;
                    }
                }
                return 1;
            };
            Kizi.prototype.startAnimation = function () {
                var t = this.game.add.tween(this.logo.scale);
                t.to({ x: this.scaleFactor * .6, y: this.scaleFactor * .6 }, 100);
                t.to({ x: this.scaleFactor * .75, y: this.scaleFactor * .75 }, 450, Phaser.Easing.Back.InOut);
                t.start();
            };
            Kizi.prototype.animateButton = function () {
                if (this.config.showPlayButton === false) {
                    return this.handler(this.game.input.pointer1, { type: 'mousedown' });
                }
                this.game.tweens.remove(this.buttonTween);
                this.playButton.scale.set(this.scaleFactor);
                this.playButton.visible = true;
                this.buttonTween = this.game.add.tween(this.playButton.scale);
                this.buttonTween.to({ x: 1.14 * this.scaleFactor, y: 1.14 * this.scaleFactor }, 420, Phaser.Easing.Quadratic.InOut, true, 500);
                this.buttonTween.yoyo(true).onComplete.add(this.animateButton, this);
                this.buttonTween.start();
            };
            Kizi.prototype.update = function () {
                this.background.update();
                this.twirl.angle += 5;
            };
            Kizi.prototype.loadUpdate = function () {
                this.background.update();
            };
            Kizi.prototype.resize = function () {
                this.scaleFactor = this.getScale();
                this.background.resize(this.scaleFactor);
                this.resizeObjects();
                if (this.created && this.preloadReady) {
                    this.animateButton();
                }
            };
            Kizi.prototype.shutdown = function () {
                _super.prototype.shutdown.call(this);
                this.logo.destroy(true);
                this.monster.destroy(true);
                this.playButton.destroy(true);
                this.background.destroy(true);
                this.preloadText.destroy(true);
                this.logo = null;
                this.monster = null;
                this.playButton = null;
                this.background = null;
                this.preloadText = null;
                this.config = null;
                this.game.scale.onSizeChange.remove(this.resize, this);
                this.game.load.onLoadStart.remove(this.onPreloadStart, this);
                this.game.load.onFileComplete.remove(this.onPreloadedFile, this);
                this.game.load.onLoadComplete.remove(this.onPreloadEnd, this);
                this.game.state.remove(SplashScreen.Preloader.Name);
                this.game.state.remove(SplashScreen.SplashPreloader.Name);
                this.game.state.remove(this.name);
            };
            return Kizi;
        }(Phaser.State));
        Kizi.Name = 'kiziSplashScreen';
        Kizi.IdealWidth = 860;
        Kizi.MaxDots = 3;
        SplashScreen.Kizi = Kizi;
    })(SplashScreen = Fabrique.SplashScreen || (Fabrique.SplashScreen = {}));
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var SplashScreen;
    (function (SplashScreen) {
        var Neutral = (function (_super) {
            __extends(Neutral, _super);
            function Neutral() {
                var _this = _super.call(this) || this;
                _this.name = Neutral.Name;
                _this.scaleFactor = 1;
                _this.created = false;
                _this.preloadReady = false;
                _this.clicked = false;
                _this.dots = 1;
                _this.dotText = '.';
                _this.tId = 0;
                return _this;
            }
            Neutral.prototype.init = function (config, background) {
                this.config = config;
                this.background = background;
                this.game.scale.onSizeChange.add(this.resize, this);
            };
            Neutral.prototype.preload = function () {
                this.game.add.existing(this.background);
                this.createObjects();
                this.scaleFactor = this.getScale();
                this.resizeObjects();
                this.startAnimation();
                this.game.load.onLoadStart.add(this.onPreloadStart, this);
                this.game.load.onFileComplete.add(this.onPreloadedFile, this);
                this.game.load.onLoadComplete.add(this.onPreloadEnd, this);
                this.config.preloadHandler();
                if (this.game.load.totalQueuedFiles() === 0) {
                    this.onPreloadEnd();
                }
            };
            Neutral.prototype.onPreloadStart = function () {
            };
            Neutral.prototype.onPreloadedFile = function () {
            };
            Neutral.prototype.onPreloadEnd = function () {
                this.preloadReady = true;
                this.loadBack.visible = false;
                this.loadBar.visible = false;
                this.game.input.onUp.add(this.handler, this);
                this.animateButton();
            };
            Neutral.prototype.createObjects = function () {
                this.loadBack = this.game.add.sprite(this.game.width / 2, this.game.height / 2, 'loader');
                this.loadBack.anchor.set(0.5);
                var gx = this.game.make.graphics(0, 0);
                gx.beginFill(0xFFFFFF, 1)
                    .drawRoundedRect(0, 0, 350, 20, 5)
                    .endFill();
                this.loadBar = this.game.add.sprite(this.game.width / 2 - 175, this.game.height / 2 - 5, gx.generateTexture());
                this.loadBar.anchor.set(0, 0.5);
                this.load.setPreloadSprite(this.loadBar);
                this.playButton = this.game.add.button(this.game.width / 2, this.game.height / 2, 'fgs_play', this.handler, this, 0, 0, 1, 0);
                this.playButton.anchor.set(0.5);
                this.playButton.scale.set(this.scaleFactor);
                this.playButton.visible = false;
                this.created = true;
            };
            Neutral.prototype.resizeObjects = function () {
                if (!this.created) {
                    return;
                }
                if (!Fabrique.Utils.isOnDevice(this.game)) {
                    this.playButton.x = this.game.width / 2;
                    this.playButton.y = this.game.height / 2;
                }
            };
            Neutral.prototype.handler = function (pointer, event) {
                if (this.clicked || event.type === 'mouseout') {
                    return;
                }
                this.clicked = true;
                this.game.tweens.remove(this.buttonTween);
                this.game.camera.fade(0x000000, 250);
                var t = this.game.add.tween(this.playButton.scale);
                t.to({ x: 0, y: 0 }, 250, Phaser.Easing.Back.In).start();
                if (this.config.mobilePlayClickhandler !== undefined) {
                    this.config.mobilePlayClickhandler();
                }
                else {
                    this.game.state.start(this.config.nextState);
                }
                this.game.input.onUp.remove(this.handler, this);
            };
            Neutral.prototype.getScale = function () {
                if (!Fabrique.Utils.isOnDevice(this.game)) {
                    if (this.game.width < this.game.height) {
                        return (this.game.width / 6 * 4) / SplashScreen.FunnyGames.IdealWidth;
                    }
                    else {
                        return (this.game.width / 6 * 3) / SplashScreen.FunnyGames.IdealWidth;
                    }
                }
                else {
                    if (this.game.width < SplashScreen.FunnyGames.IdealWidth * 1.5) {
                        return (this.game.width / 6 * 4) / SplashScreen.FunnyGames.IdealWidth;
                    }
                }
                return 1;
            };
            Neutral.prototype.startAnimation = function () {
            };
            Neutral.prototype.animateButton = function () {
                if (this.config.showPlayButton === false) {
                    return this.handler(this.game.input.pointer1, { type: 'mousedown' });
                }
                this.game.tweens.remove(this.buttonTween);
                this.playButton.scale.set(this.scaleFactor);
                this.playButton.visible = true;
                this.buttonTween = this.game.add.tween(this.playButton.scale);
                this.buttonTween.to({ x: 1.14 * this.scaleFactor, y: 1.14 * this.scaleFactor }, 420, Phaser.Easing.Quadratic.InOut, true, 500);
                this.buttonTween.yoyo(true).onComplete.add(this.animateButton, this);
                this.buttonTween.start();
            };
            Neutral.prototype.update = function () {
                this.background.update();
            };
            Neutral.prototype.loadUpdate = function () {
                this.background.update();
            };
            Neutral.prototype.resize = function () {
                this.scaleFactor = this.getScale();
                this.background.resize(this.scaleFactor);
                this.resizeObjects();
                if (this.created && this.preloadReady) {
                    this.animateButton();
                }
            };
            Neutral.prototype.shutdown = function () {
                this.game.scale.onSizeChange.remove(this.resize, this);
                this.game.load.onLoadStart.remove(this.onPreloadStart, this);
                this.game.load.onFileComplete.remove(this.onPreloadedFile, this);
                this.game.load.onLoadComplete.remove(this.onPreloadEnd, this);
                this.loadBack.destroy(true);
                this.loadBar.destroy(true);
                this.playButton.destroy(true);
                this.background.destroy(true);
                this.loadBack = null;
                this.loadBar = null;
                this.playButton = null;
                this.background = null;
                this.game.state.remove(SplashScreen.Preloader.Name);
                this.game.state.remove(SplashScreen.SplashPreloader.Name);
                this.game.state.remove(this.name);
            };
            return Neutral;
        }(Phaser.State));
        Neutral.Name = 'neutralSplashScreen';
        Neutral.IdealWidth = 463;
        Neutral.MaxDots = 3;
        SplashScreen.Neutral = Neutral;
    })(SplashScreen = Fabrique.SplashScreen || (Fabrique.SplashScreen = {}));
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var SplashScreen;
    (function (SplashScreen) {
        var Shine = (function (_super) {
            __extends(Shine, _super);
            function Shine(game) {
                var _this = _super.call(this, game) || this;
                _this.graphic1 = _this.create(0, 0, 'kizi_atlas_new', 'shine2 instance 10000');
                _this.graphic1.anchor.setTo(0.5);
                _this.graphic1.angle = 90;
                _this.graphic2 = _this.create(0, 0, 'kizi_atlas_new', 'shine2 instance 10000');
                _this.graphic2.anchor.setTo(0.5);
                _this.graphic3 = _this.create(0, 0, 'kizi_atlas_new', 'shine1 instance 10000');
                _this.graphic3.anchor.setTo(0.5);
                return _this;
            }
            Shine.prototype.start = function (x, y, scale, setIndex) {
                if (setIndex === void 0) { setIndex = false; }
                if (setIndex === true) {
                    this.parent.setChildIndex(this, this.parent.children.length - 1);
                }
                this.x = x;
                this.y = y;
                this.scale.setTo(scale);
                this.visible = true;
                this.graphic1.alpha = 0;
                this.graphic1.scale.setTo(1, 0.4);
                this.graphic2.alpha = 0;
                this.graphic2.scale.setTo(1, 0.4);
                this.graphic3.alpha = 1;
                this.graphic3.scale.setTo(0);
                this.game.add.tween(this.graphic3.scale).to({ x: 1, y: 1 }, 400, Phaser.Easing.Linear.None, true).onComplete.addOnce(function () {
                    this.game.add.tween(this.graphic3.scale).to({ x: 0.2, y: 0.2 }, 200, Phaser.Easing.Linear.None, true);
                    this.game.add.tween(this.graphic3).to({ alpha: 0 }, 200, Phaser.Easing.Linear.None, true);
                }, this);
                this.game.add.tween(this.graphic2).to({ alpha: 1 }, 200, Phaser.Easing.Linear.None, true, 200);
                this.game.add.tween(this.graphic2.scale).to({ y: 1.4 }, 200, Phaser.Easing.Linear.None, true, 200).onComplete.addOnce(function () {
                    this.game.add.tween(this.graphic2.scale).to({ x: 0.25 }, 300, Phaser.Easing.Linear.None, true, 200);
                    this.game.add.tween(this.graphic2).to({ alpha: 0 }, 300, Phaser.Easing.Linear.None, true, 200);
                }, this);
                this.game.add.tween(this.graphic1).to({ alpha: 1 }, 200, Phaser.Easing.Linear.None, true, 200);
                this.game.add.tween(this.graphic1.scale).to({ y: 1.4 }, 200, Phaser.Easing.Linear.None, true, 200).onComplete.addOnce(function () {
                    this.game.add.tween(this.graphic1.scale).to({ x: 0.25 }, 300, Phaser.Easing.Linear.None, true, 400);
                    this.game.add.tween(this.graphic1).to({ alpha: 0 }, 300, Phaser.Easing.Linear.None, true, 400).onComplete.addOnce(function () {
                        this.visible = false;
                    }, this);
                }, this);
            };
            Shine.prototype.destroy = function () {
                _super.prototype.destroy.call(this);
                this.graphic1 = null;
                this.graphic2 = null;
                this.graphic3 = null;
            };
            return Shine;
        }(Phaser.Group));
        SplashScreen.Shine = Shine;
    })(SplashScreen = Fabrique.SplashScreen || (Fabrique.SplashScreen = {}));
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var SplashScreen;
    (function (SplashScreen) {
        var SmallPart = (function (_super) {
            __extends(SmallPart, _super);
            function SmallPart(game, x, y, key, frame, floor, cell) {
                var _this = _super.call(this, game, x, y, key, frame) || this;
                _this.state = 0;
                _this.counter = 0;
                _this.skewX = 0;
                _this.skewY = 0;
                _this._srB = 0;
                _this._srC = 0;
                _this._crA = 1;
                _this._crD = 1;
                _this._cachedRotX = 0;
                _this._cachedRotY = 0;
                _this.onComplete = new Phaser.Signal();
                _this.tweenDetails = new Array();
                _this.floor = floor;
                _this.cell = cell;
                _this.updateTransform = function (parent) {
                    if (!parent && !this.parent && !this.game) {
                        return this;
                    }
                    var p = this.parent;
                    if (parent) {
                        p = parent;
                    }
                    else if (!this.parent) {
                        p = this.game.world;
                    }
                    var pt = p.worldTransform;
                    var wt = this.worldTransform;
                    var a, b, c, d, tx, ty;
                    var rotY = this.rotation + this.skewY;
                    var rotX = this.rotation + this.skewX;
                    if (rotY % Phaser.Math.PI2 || rotX % Phaser.Math.PI2) {
                        if (rotX !== this._cachedRotX || rotY !== this._cachedRotY) {
                            this._cachedRotX = rotX;
                            this._cachedRotY = rotY;
                            this._crA = Math.cos(rotY);
                            this._srB = Math.sin(rotY);
                            this._srC = Math.sin(-rotX);
                            this._crD = Math.cos(rotX);
                        }
                        a = this._crA * this.scale.x;
                        b = this._srB * this.scale.x;
                        c = this._srC * this.scale.y;
                        d = this._crD * this.scale.y;
                        tx = this.position.x;
                        ty = this.position.y;
                        if (this.pivot.x || this.pivot.y) {
                            tx -= this.pivot.x * a + this.pivot.y * c;
                            ty -= this.pivot.x * b + this.pivot.y * d;
                        }
                        wt.a = a * pt.a + b * pt.c;
                        wt.b = a * pt.b + b * pt.d;
                        wt.c = c * pt.a + d * pt.c;
                        wt.d = c * pt.b + d * pt.d;
                        wt.tx = tx * pt.a + ty * pt.c + pt.tx;
                        wt.ty = tx * pt.b + ty * pt.d + pt.ty;
                    }
                    else {
                        a = this.scale.x;
                        d = this.scale.y;
                        tx = this.position.x - this.pivot.x * a;
                        ty = this.position.y - this.pivot.y * d;
                        wt.a = a * pt.a;
                        wt.b = a * pt.b;
                        wt.c = d * pt.c;
                        wt.d = d * pt.d;
                        wt.tx = tx * pt.a + ty * pt.c + pt.tx;
                        wt.ty = tx * pt.b + ty * pt.d + pt.ty;
                    }
                    this.worldAlpha = this.alpha * p.worldAlpha;
                    this.worldPosition.set(wt.tx, wt.ty);
                    this.worldScale.set(this.scale.x * Math.sqrt(wt.a * wt.a + wt.c * wt.c), this.scale.y * Math.sqrt(wt.b * wt.b + wt.d * wt.d));
                    this.worldRotation = Math.atan2(-wt.c, wt.d);
                    this._currentBounds = null;
                    if (this.transformCallback) {
                        this.transformCallback.call(this.transformCallbackContext, wt, pt);
                    }
                    if (this._cacheAsBitmap) {
                        return;
                    }
                    for (var i = 0; i < this.children.length; i++) {
                        this.children[i].updateTransform();
                    }
                    return this;
                };
                return _this;
            }
            SmallPart.prototype.show = function (dir) {
                this.dir = dir;
                this.setTween(1, 14, { scaleX: 1 });
            };
            SmallPart.prototype.setTween = function (state, duration, properties) {
                if (!this.tweenDetails) {
                    return;
                }
                if (this.tweenDetails.length !== 0) {
                    this.tweenDetails.splice(0, this.tweenDetails.length);
                }
                this.state = state;
                var start;
                var end;
                this.counter = 0;
                this.percent = 0;
                this.duration = duration;
                for (var _i = 0, _a = Object.keys(properties); _i < _a.length; _i++) {
                    var itemName = _a[_i];
                    start = this[itemName];
                    end = properties[itemName];
                    if (start === end) {
                        continue;
                    }
                    this.tweenDetails.push({ propertyName: itemName, start: start, change: end - start });
                }
            };
            SmallPart.prototype.update = function () {
                if (!this.tweenDetails) {
                    return;
                }
                if (this.state <= 0) {
                    return;
                }
                else if (this.state === 1 && this.counter === 3) {
                    this.onComplete.dispatch(this.floor, this.cell, this.dir);
                }
                else if (this.state === 6) {
                    this.destroy();
                    return;
                }
                this.counter += 1;
                this.percent = this.counter / this.duration;
                for (var i = 0; i < this.tweenDetails.length; i++) {
                    this[this.tweenDetails[i].propertyName] = this.tweenDetails[i].start + (this.tweenDetails[i].change * this.percent);
                }
                if (this.percent >= 1) {
                    if (this.state === 3) {
                        this.setTween(4, 14, { alpha: 0 });
                    }
                    else if (this.state === 4) {
                        this.onComplete.dispatch(this.floor, this.cell);
                        this.destroy();
                    }
                    else if (this.state === 5) {
                        this.onComplete.dispatch();
                        this.state = 6;
                    }
                    else {
                        this.state = 0;
                    }
                }
            };
            Object.defineProperty(SmallPart.prototype, "scaleX", {
                get: function () {
                    return this.scale.x;
                },
                set: function (value) {
                    this.scale.x = value;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(SmallPart.prototype, "scaleY", {
                get: function () {
                    return this.scale.y;
                },
                set: function (value) {
                    this.scale.y = value;
                },
                enumerable: true,
                configurable: true
            });
            SmallPart.prototype.destroy = function () {
                _super.prototype.destroy.call(this);
                this.onComplete = null;
                this.tweenDetails = [];
                this.tweenDetails = null;
            };
            return SmallPart;
        }(Phaser.Sprite));
        SplashScreen.SmallPart = SmallPart;
    })(SplashScreen = Fabrique.SplashScreen || (Fabrique.SplashScreen = {}));
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var SplashScreen;
    (function (SplashScreen) {
        var PlayCell = (function (_super) {
            __extends(PlayCell, _super);
            function PlayCell() {
                var _this = _super.call(this) || this;
                _this.name = PlayCell.Name;
                _this.scaleFactor = 1;
                _this.width = 787;
                _this.height = 494;
                _this.created = false;
                _this.preloadTexts = [];
                _this.preloadReady = false;
                _this.clicked = false;
                _this.tId = 0;
                return _this;
            }
            PlayCell.prototype.init = function (config, background) {
                this.config = config;
                this.background = background;
                this.game.scale.onSizeChange.add(this.resize, this);
            };
            PlayCell.prototype.preload = function () {
                this.game.add.existing(this.background);
                this.scaleFactor = this.getScale();
                this.createObjects();
                this.resizeObjects();
                this.game.load.onLoadStart.add(this.onPreloadStart, this);
                this.game.load.onFileComplete.add(this.onPreloadedFile, this);
                this.game.load.onLoadComplete.add(this.onPreloadEnd, this);
                this.config.preloadHandler();
                if (this.game.load.totalQueuedFiles() === 0) {
                    this.onPreloadEnd();
                }
            };
            PlayCell.prototype.onPreloadStart = function () {
                this.t = Date.now();
            };
            PlayCell.prototype.onPreloadedFile = function () {
            };
            PlayCell.prototype.onPreloadEnd = function () {
                this.preloadReady = true;
                this.game.input.onUp.add(this.handler, this);
                this.animateButton();
            };
            PlayCell.prototype.createObjects = function () {
                this.spine = this.game.add.spine(this.game.width / 2, this.game.height / 2, 'splash_playcell');
                this.spine.setMixByName("intro", "loop", 0.2);
                this.spine.setMixByName("loop", "outro", 0.2);
                this.spine.setAnimationByName(0, 'intro', false);
                this.spine.addAnimationByName(0, 'loop', true, 0);
                this.logo = this.game.add.sprite(this.game.width / 2, this.game.height * .4, 'playcell_atlas', 'logo');
                this.logo.scale.set(this.scaleFactor);
                this.logo.anchor.set(0.5);
                this.logo.visible = false;
                this.playButton = this.game.add.image(this.game.width / 2, this.game.height, 'playcell_atlas', 'button');
                this.playButton.anchor.set(0.5);
                this.playButton.scale.set(this.scaleFactor);
                this.playButton.y = this.logo.y + this.logo.height * .75;
                this.playButton.inputEnabled = true;
                this.playButton.events.onInputUp.add(this.handler, this);
                this.playButton.visible = false;
                this.created = true;
            };
            PlayCell.prototype.resizeObjects = function () {
                if (!this.created) {
                    return;
                }
                this.logo.position.set(this.game.width / 2, this.game.height * .4);
                this.logo.scale.set(this.scaleFactor);
                this.playButton.x = this.game.width / 2;
                this.playButton.y = this.logo.y + this.logo.height * .75;
            };
            PlayCell.prototype.handler = function (pointer, event) {
                if (this.clicked || event.type === 'mouseout') {
                    return;
                }
                this.clicked = true;
                this.game.tweens.remove(this.buttonTween);
                this.game.camera.fade(0x000000, 250);
                var t = this.game.add.tween(this.playButton.scale);
                t.to({ x: 0, y: 0 }, 250, Phaser.Easing.Back.In).start();
                if (this.config.mobilePlayClickhandler !== undefined) {
                    this.config.mobilePlayClickhandler();
                }
                else {
                    this.game.state.start(this.config.nextState);
                }
                this.game.input.onUp.remove(this.handler, this);
            };
            PlayCell.prototype.getScale = function () {
                if (this.game.width < this.game.height) {
                    return (this.game.width / 6 * 5) / this.width;
                }
                else {
                    return (this.game.height / 6 * 5) / this.height;
                }
            };
            PlayCell.prototype.animateButton = function () {
                var _this = this;
                if (this.config.showPlayButton === false) {
                    return this.handler(this.game.input.pointer1, { type: 'mousedown' });
                }
                this.resizeObjects();
                this.spine.setAnimationByName(0, 'outro', false);
                this.spine.onComplete.add(function () {
                    _this.logo.visible = true;
                    _this.playButton.visible = true;
                    _this.buttonTween = _this.game.add.tween(_this.playButton.scale);
                    _this.buttonTween.to({ x: 1.14 * _this.scaleFactor, y: 1.14 * _this.scaleFactor }, 420, Phaser.Easing.Quadratic.InOut, true, 500);
                    _this.buttonTween.yoyo(true).onComplete.add(_this.animateButton, _this);
                    _this.buttonTween.start();
                    _this.spine.visible = false;
                });
                this.playButton.scale.set(this.scaleFactor);
            };
            PlayCell.prototype.update = function () {
                this.background.update();
            };
            PlayCell.prototype.loadUpdate = function () {
                this.background.update();
            };
            PlayCell.prototype.resize = function () {
                this.scaleFactor = this.getScale();
                this.background.resize(this.scaleFactor);
                this.resizeObjects();
                if (this.created && this.preloadReady) {
                    this.animateButton();
                }
            };
            PlayCell.prototype.shutdown = function () {
                _super.prototype.shutdown.call(this);
                this.playButton.destroy(true);
                this.background.destroy(true);
                this.spine.destroy(true);
                this.playButton = null;
                this.logo = null;
                this.background = null;
                this.game.scale.onSizeChange.remove(this.resize, this);
                this.game.load.onLoadStart.remove(this.onPreloadStart, this);
                this.game.load.onFileComplete.remove(this.onPreloadedFile, this);
                this.game.load.onLoadComplete.remove(this.onPreloadEnd, this);
                this.game.state.remove(SplashScreen.Preloader.Name);
                this.game.state.remove(SplashScreen.SplashPreloader.Name);
                this.game.state.remove(this.name);
            };
            return PlayCell;
        }(Phaser.State));
        PlayCell.Name = 'playCellSplashScreen';
        SplashScreen.PlayCell = PlayCell;
    })(SplashScreen = Fabrique.SplashScreen || (Fabrique.SplashScreen = {}));
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var SplashScreen;
    (function (SplashScreen) {
        var Spele = (function (_super) {
            __extends(Spele, _super);
            function Spele() {
                var _this = _super.call(this) || this;
                _this.name = Spele.Name;
                _this.scaleFactor = 1;
                _this.created = false;
                _this.preloadReady = false;
                _this.clicked = false;
                _this.preloadTexts = [
                    'Spelletje wordt geladen'
                ];
                _this.dotText = '.';
                _this.tId = 0;
                return _this;
            }
            Spele.prototype.init = function (config, background) {
                this.config = config;
                this.background = background;
                if (this.config.preloadTexts) {
                    this.preloadTexts = this.config.preloadTexts;
                }
                this.game.scale.onSizeChange.add(this.resize, this);
            };
            Spele.prototype.preload = function () {
                this.game.add.existing(this.background);
                this.createObjects();
                this.scaleFactor = this.getScale();
                this.resizeObjects();
                this.startAnimation();
                this.game.load.onLoadStart.add(this.onPreloadStart, this);
                this.game.load.onFileComplete.add(this.onPreloadedFile, this);
                this.game.load.onLoadComplete.add(this.onPreloadEnd, this);
                this.config.preloadHandler();
                if (this.game.load.totalQueuedFiles() === 0) {
                    this.onPreloadEnd();
                }
            };
            Spele.prototype.onPreloadStart = function () {
                this.t = Date.now();
                this.preloadText.setText('Spelletje wordt geladen');
            };
            Spele.prototype.onPreloadedFile = function () {
                if (Date.now() - this.t > 1000) {
                    this.t = Date.now();
                    this.tId++;
                    if (this.tId >= this.preloadTexts.length) {
                        this.tId = 0;
                    }
                }
                if (this.dotText.length >= 3) {
                    this.dotText = '.';
                }
                else {
                    this.dotText += '.';
                }
                this.preloadText.setText(this.preloadTexts[this.tId] + this.dotText);
            };
            Spele.prototype.onPreloadEnd = function () {
                this.preloadReady = true;
                this.preloadText.visible = false;
                this.game.input.onUp.add(this.handler, this);
                this.animateButton();
            };
            Spele.prototype.createObjects = function () {
                this.twirl = this.game.add.image(this.game.width / 2, this.game.height / 2, 'spele_atlas', 'spele_bg_pattern');
                this.twirl.anchor.set(0.5);
                this.twirl.width = this.twirl.height = (this.game.width > this.game.height) ?
                    this.game.width : this.game.height;
                this.jelly = this.game.add.spine(0, 0, 'jelly_skeleton');
                this.jelly.setAnimationByName(0, 'idle', true);
                this.preloadText = this.game.add.text(this.game.width / 2, this.game.height / 2 + 230, '', {
                    font: 'Arial',
                    fontSize: 40,
                    fill: '#ffffff',
                    fontWeight: 'bold'
                });
                this.preloadText.anchor.set(0.5);
                this.logo = this.game.add.image(0, 0, 'spele_atlas', 'spele_logo');
                this.logo.anchor.set(0.5);
                Spele.IdealWidth = this.logo.getBounds().width * 1.5;
                var btn_image = 'spele_button';
                this.playButton = this.game.add.button(this.game.width / 2, this.game.height * .85, 'spele_atlas', this.handler, this, btn_image, btn_image, btn_image, btn_image);
                this.playButton.anchor.set(0.5);
                this.playButton.scale.set(this.scaleFactor);
                this.playButton.visible = false;
                this.created = true;
            };
            Spele.prototype.handler = function (pointer, event) {
                if (this.clicked || event.type === 'mouseout') {
                    return;
                }
                this.clicked = true;
                this.game.tweens.remove(this.buttonTween);
                this.game.camera.fade(0x000000, 250);
                var t = this.game.add.tween(this.playButton.scale);
                t.to({ x: 0, y: 0 }, 250, Phaser.Easing.Back.In).start();
                if (this.config.mobilePlayClickhandler !== undefined) {
                    this.config.mobilePlayClickhandler();
                }
                else {
                    this.game.state.start(this.config.nextState);
                }
                this.game.input.onUp.remove(this.handler, this);
            };
            Spele.prototype.resizeObjects = function () {
                if (!this.created) {
                    return;
                }
                this.logo.scale.set(this.scaleFactor * .5);
                this.logo.y = this.game.height * .25;
                this.logo.x = this.game.width / 2;
                this.jelly.scale.set(this.scaleFactor * 0.5);
                this.jelly.autoUpdateTransform();
                this.jelly.x = this.game.width / 2;
                this.jelly.y = this.game.height / 2 + this.jelly.height * 1.2;
                this.preloadText.x = this.game.width / 2;
                this.preloadText.y = this.game.height * .85;
                this.preloadText.scale.set(this.scaleFactor);
                this.playButton.x = this.game.width / 2;
                this.playButton.y = this.game.height * .84;
                this.twirl.position.set(this.game.width / 2, this.game.height / 2);
            };
            Spele.prototype.getScale = function () {
                if (!Fabrique.Utils.isOnDevice(this.game)) {
                    if (this.game.width < this.game.height) {
                        return (this.game.width) / Spele.IdealWidth;
                    }
                    else {
                        return (this.game.width / 6 * 3) / Spele.IdealWidth;
                    }
                }
                else {
                    if (this.game.width < Spele.IdealWidth * 1.5) {
                        return (this.game.width / 6 * 4) / Spele.IdealWidth;
                    }
                }
                return 1;
            };
            Spele.prototype.startAnimation = function () {
                var t = this.game.add.tween(this.logo.scale);
                t.to({ x: this.scaleFactor * .6, y: this.scaleFactor * .6 }, 100);
                t.to({ x: this.scaleFactor * .75, y: this.scaleFactor * .75 }, 450, Phaser.Easing.Back.InOut);
                t.start();
            };
            Spele.prototype.animateButton = function () {
                if (this.config.showPlayButton === false) {
                    return this.handler(this.game.input.pointer1, { type: 'mousedown' });
                }
                this.game.tweens.remove(this.buttonTween);
                this.playButton.scale.set(this.scaleFactor);
                this.playButton.visible = true;
                this.buttonTween = this.game.add.tween(this.playButton.scale);
                this.buttonTween.to({ x: 1.14 * this.scaleFactor, y: 1.14 * this.scaleFactor }, 420, Phaser.Easing.Quadratic.InOut, true, 500);
                this.buttonTween.yoyo(true).onComplete.add(this.animateButton, this);
                this.buttonTween.start();
            };
            Spele.prototype.update = function () {
                this.background.update();
                this.twirl.angle += 5;
            };
            Spele.prototype.loadUpdate = function () {
                this.background.update();
            };
            Spele.prototype.resize = function () {
                this.scaleFactor = this.getScale();
                this.background.resize(this.scaleFactor);
                this.resizeObjects();
                if (this.created && this.preloadReady) {
                    this.animateButton();
                }
            };
            Spele.prototype.shutdown = function () {
                _super.prototype.shutdown.call(this);
                this.logo.destroy(true);
                this.jelly.destroy(true);
                this.playButton.destroy(true);
                this.background.destroy(true);
                this.preloadText.destroy(true);
                this.logo = null;
                this.jelly = null;
                this.playButton = null;
                this.background = null;
                this.preloadText = null;
                this.config = null;
                this.game.scale.onSizeChange.remove(this.resize, this);
                this.game.load.onLoadStart.remove(this.onPreloadStart, this);
                this.game.load.onFileComplete.remove(this.onPreloadedFile, this);
                this.game.load.onLoadComplete.remove(this.onPreloadEnd, this);
                this.game.state.remove(SplashScreen.Preloader.Name);
                this.game.state.remove(SplashScreen.SplashPreloader.Name);
                this.game.state.remove(this.name);
            };
            return Spele;
        }(Phaser.State));
        Spele.Name = 'speleSplashScreen';
        Spele.IdealWidth = 860;
        Spele.MaxDots = 3;
        SplashScreen.Spele = Spele;
    })(SplashScreen = Fabrique.SplashScreen || (Fabrique.SplashScreen = {}));
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var SplashScreen;
    (function (SplashScreen) {
        var Spil = (function (_super) {
            __extends(Spil, _super);
            function Spil() {
                var _this = _super.call(this) || this;
                _this.name = Spil.Name;
                _this.scaleFactor = 1;
                _this.created = false;
                _this.preloadReady = false;
                _this.clicked = false;
                _this.dots = 1;
                _this.dotText = '.';
                _this.tId = 0;
                return _this;
            }
            Spil.prototype.init = function (config, background) {
                this.config = config;
                this.background = background;
                this.game.scale.onSizeChange.add(this.resize, this);
            };
            Spil.prototype.preload = function () {
                this.game.add.existing(this.background);
                this.createObjects();
                this.scaleFactor = this.getScale();
                this.resizeObjects();
                this.startAnimation();
                this.game.load.onLoadStart.add(this.onPreloadStart, this);
                this.game.load.onFileComplete.add(this.onPreloadedFile, this);
                this.game.load.onLoadComplete.add(this.onPreloadEnd, this);
                this.config.preloadHandler();
                if (this.game.load.totalQueuedFiles() === 0) {
                    this.onPreloadEnd();
                }
            };
            Spil.prototype.onPreloadStart = function () {
            };
            Spil.prototype.onPreloadedFile = function () {
            };
            Spil.prototype.onPreloadEnd = function () {
                this.preloadReady = true;
                this.loadBack.visible = false;
                this.loadBar.visible = false;
                this.game.input.onUp.add(this.handler, this);
                this.animateButton();
            };
            Spil.prototype.createObjects = function () {
                this.logo = this.game.add.image(0, 0, 'logo');
                this.logo.anchor.set(0.5);
                Spil.IdealWidth = this.logo.getBounds().width;
                this.loadBack = this.game.add.sprite(this.game.width / 2, this.game.height * .75, 'loader');
                this.loadBack.anchor.set(0.5);
                var gx = this.game.make.graphics(0, 0);
                gx.beginFill(0xFFFFFF, 1)
                    .drawRoundedRect(0, 0, 350, 20, 5)
                    .endFill();
                this.loadBar = this.game.add.sprite(this.game.width / 2 - 175, this.game.height * .75 - 5, gx.generateTexture());
                this.loadBar.anchor.set(0, 0.5);
                this.load.setPreloadSprite(this.loadBar);
                this.playButton = this.game.add.button(this.game.width / 2, this.game.height * .75, 'fgs_play', this.handler, this, 0, 0, 1, 0);
                this.playButton.anchor.set(0.5);
                this.playButton.scale.set(this.scaleFactor);
                this.playButton.visible = false;
                this.created = true;
            };
            Spil.prototype.resizeObjects = function () {
                if (!this.created) {
                    return;
                }
                this.logo.scale.set(this.scaleFactor);
                this.logo.y = this.game.height / 2;
                this.logo.x = this.game.width / 2;
                if (!Fabrique.Utils.isOnDevice(this.game)) {
                    this.playButton.x = this.game.width / 2;
                    this.playButton.y = this.game.height * .75;
                }
            };
            Spil.prototype.handler = function (pointer, event) {
                if (this.clicked || event.type === 'mouseout') {
                    return;
                }
                this.clicked = true;
                this.game.tweens.remove(this.buttonTween);
                this.game.camera.fade(0x000000, 250);
                var t = this.game.add.tween(this.playButton.scale);
                t.to({ x: 0, y: 0 }, 250, Phaser.Easing.Back.In).start();
                if (this.config.mobilePlayClickhandler !== undefined) {
                    this.config.mobilePlayClickhandler();
                }
                else {
                    this.game.state.start(this.config.nextState);
                }
                this.game.input.onUp.remove(this.handler, this);
            };
            Spil.prototype.getScale = function () {
                if (!Fabrique.Utils.isOnDevice(this.game)) {
                    if (this.game.width < this.game.height) {
                        return (this.game.width / 6 * 4) / Spil.IdealWidth;
                    }
                    else {
                        return (this.game.width / 6 * 3) / Spil.IdealWidth;
                    }
                }
                else {
                    if (this.game.width < Spil.IdealWidth * 1.5) {
                        return (this.game.width / 6 * 4) / Spil.IdealWidth;
                    }
                }
                return 1;
            };
            Spil.prototype.startAnimation = function () {
            };
            Spil.prototype.animateButton = function () {
                if (Fabrique.Utils.isOnDevice(this.game)) {
                    return;
                }
                this.game.tweens.remove(this.buttonTween);
                this.playButton.scale.set(this.scaleFactor);
                this.playButton.visible = true;
                this.buttonTween = this.game.add.tween(this.playButton.scale);
                this.buttonTween.to({ x: 1.14 * this.scaleFactor, y: 1.14 * this.scaleFactor }, 420, Phaser.Easing.Quadratic.InOut, true, 500);
                this.buttonTween.yoyo(true).onComplete.add(this.animateButton, this);
                this.buttonTween.start();
            };
            Spil.prototype.update = function () {
                this.background.update();
            };
            Spil.prototype.loadUpdate = function () {
                this.background.update();
            };
            Spil.prototype.resize = function () {
                this.scaleFactor = this.getScale();
                this.background.resize(this.scaleFactor);
                this.resizeObjects();
                if (this.created && this.preloadReady) {
                    this.animateButton();
                }
            };
            Spil.prototype.shutdown = function () {
                this.game.scale.onSizeChange.remove(this.resize, this);
                this.game.load.onLoadStart.remove(this.onPreloadStart, this);
                this.game.load.onFileComplete.remove(this.onPreloadedFile, this);
                this.game.load.onLoadComplete.remove(this.onPreloadEnd, this);
                this.loadBack.destroy(true);
                this.loadBar.destroy(true);
                this.playButton.destroy(true);
                this.background.destroy(true);
                this.loadBack = null;
                this.loadBar = null;
                this.playButton = null;
                this.background = null;
                this.game.state.remove(SplashScreen.Preloader.Name);
                this.game.state.remove(SplashScreen.SplashPreloader.Name);
                this.game.state.remove(this.name);
            };
            return Spil;
        }(Phaser.State));
        Spil.Name = 'spilSplashScreen';
        Spil.IdealWidth = 531;
        Spil.MaxDots = 3;
        SplashScreen.Spil = Spil;
    })(SplashScreen = Fabrique.SplashScreen || (Fabrique.SplashScreen = {}));
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var SplashScreen;
    (function (SplashScreen) {
        var Yepi = (function (_super) {
            __extends(Yepi, _super);
            function Yepi() {
                var _this = _super.call(this) || this;
                _this.name = Yepi.Name;
                _this.scaleFactor = 1;
                _this.created = false;
                _this.tiles = [];
                _this.preloadReady = false;
                _this.balls = [];
                _this.clicked = false;
                _this.tId = 0;
                _this.dt = Date.now();
                _this.ddt = Date.now();
                return _this;
            }
            Yepi.prototype.init = function (config, background) {
                this.config = config;
                this.background = background;
                this.game.scale.onSizeChange.add(this.resize, this);
                this.gradientBitmap = this.game.make.bitmapData(this.game.width, this.game.height);
            };
            Yepi.prototype.preload = function () {
                this.game.add.existing(this.background);
                this.createObjects();
                this.scaleFactor = this.getScale();
                this.resizeObjects();
                this.startAnimation();
                this.game.load.onLoadStart.add(this.onPreloadStart, this);
                this.game.load.onFileComplete.add(this.onPreloadedFile, this);
                this.game.load.onLoadComplete.add(this.onPreloadEnd, this);
                this.config.preloadHandler();
                if (this.game.load.totalQueuedFiles() === 0) {
                    this.onPreloadEnd();
                }
            };
            Yepi.prototype.onPreloadStart = function () {
                this.t = Date.now();
            };
            Yepi.prototype.onPreloadedFile = function () {
            };
            Yepi.prototype.onPreloadEnd = function () {
                this.preloadReady = true;
                this.animateButton();
            };
            Yepi.prototype.createObjects = function () {
                for (var i = 0; i < 70; i++) {
                    var key = (Math.random() < 0.5) ? 'square_empty' : 'square_game_' + ("0" + (Math.random() * 32 + 1 | 0)).slice(-2);
                    var item = this.game.add.image(this.game.width / 2 + (80 * (i % 10) - 400), this.game.height / 2 + (80 * Math.floor(i / 10) - 280), 'yp_atlas', key + '.png');
                    item.alpha = 0.4;
                    this.tiles.push(item);
                }
                this.gradient = this.game.add.sprite(0, 0, this.gradientBitmap);
                this.spine = this.game.add.spine(0, 0, 'yp_splash');
                this.spine.setMixByName("flyin", "idle", 0.2);
                this.spine.visible = false;
                this.logo = this.game.add.sprite(0, 0, 'yp_atlas', 'yepi_logo.png');
                this.logo.alignIn(this.world.bounds, Phaser.TOP_CENTER, 0, -20);
                this.created = true;
                var ballTexture = this.game.make.graphics(0, 0);
                ballTexture.beginFill(0xfdc706, 1)
                    .drawCircle(0, 0, 20)
                    .endFill();
                for (var i = 0; i < 3; i++) {
                    var ball = this.game.add.sprite(0, 0, ballTexture.generateTexture());
                    ball.alignIn(this.game.world.bounds, Phaser.BOTTOM_CENTER, -50 + (50 * i), -20);
                    ball.scale.set(0);
                    ball.anchor.set(0.5);
                    this.balls.push(ball);
                    this.game.add.tween(ball.scale).to({ x: 1, y: 1 }, 900, "Linear", true, i * 300, -1).yoyo(true).delay(300);
                }
            };
            Yepi.prototype.resizeObjects = function () {
                var _this = this;
                if (!this.created) {
                    return;
                }
                this.gradientBitmap.resize(this.game.width, this.game.height);
                this.gradientBitmap.context.clearRect(0, 0, this.game.width, this.game.height);
                var grd = this.gradientBitmap.context.createRadialGradient(this.game.width / 2, this.game.height / 2, 0, this.game.width / 2, this.game.height / 2, this.game.height / 1.8);
                grd.addColorStop(0, "rgba(0, 81, 125, 0)");
                grd.addColorStop(1, "rgba(0, 81, 125, 1)");
                this.gradientBitmap.context.fillStyle = grd;
                this.gradientBitmap.context.fillRect(0, 0, this.game.width, this.game.height);
                this.spine.x = this.game.width / 2;
                this.spine.y = this.game.height / 2;
                this.spine.scale.set(this.scaleFactor);
                this.logo.scale.set(this.scaleFactor);
                this.logo.alignIn(this.world.bounds, Phaser.TOP_CENTER, 0, -20);
                this.tiles.forEach(function (item, i) {
                    item.x = _this.game.width / 2 + (80 * (i % 10) - 400);
                    item.y = _this.game.height / 2 + (80 * Math.floor(i / 10) - 280);
                });
            };
            Yepi.prototype.handler = function (pointer, event) {
                if (this.clicked || event.type === 'mouseout') {
                    return;
                }
                this.clicked = true;
                this.game.tweens.remove(this.buttonTween);
                this.game.camera.fade(0x000000, 250);
                if (this.config.mobilePlayClickhandler !== undefined) {
                    this.config.mobilePlayClickhandler();
                }
                else {
                    this.game.state.start(this.config.nextState);
                }
                this.game.input.onUp.remove(this.handler, this);
            };
            Yepi.prototype.getScale = function () {
                if (this.game.width < this.game.height) {
                    return (this.game.width / 6 * 4) / SplashScreen.FunnyGames.IdealWidth;
                }
                else {
                    return (this.game.width / 6 * 3) / SplashScreen.FunnyGames.IdealWidth;
                }
            };
            Yepi.prototype.startAnimation = function () {
            };
            Yepi.prototype.animateButton = function () {
                if (this.config.showPlayButton === false) {
                    return this.handler(this.game.input.pointer1, { type: 'mousedown' });
                }
                this.spine.visible = true;
                this.spine.setAnimationByName(0, 'flyin', false);
                this.spine.addAnimationByName(0, 'idle', true, 0);
                this.game.tweens.removeAll();
                this.balls.forEach(function (ball) {
                    ball.parent.removeChild(ball);
                    ball.destroy(true);
                });
                this.game.input.onUp.add(this.handler, this);
            };
            Yepi.prototype.update = function () {
                var d = Date.now() - this.dt;
                if (d > 200) {
                    this.tweenRandomItem();
                    this.dt = Date.now();
                }
            };
            Yepi.prototype.loadUpdate = function () {
                var d = Date.now() - this.ddt;
                if (d > 200) {
                    this.ddt = Date.now();
                    this.tweenRandomItem();
                }
            };
            Yepi.prototype.tweenRandomItem = function () {
                var item = this.tiles[(Math.random() * this.tiles.length | 0)];
                this.game.add.tween(item).to({ alpha: 1 }, 1000, Phaser.Easing.Linear.None, true, 0, 0, true);
            };
            Yepi.prototype.resize = function () {
                this.scaleFactor = this.getScale();
                this.background.resize(this.scaleFactor);
                this.resizeObjects();
            };
            Yepi.prototype.shutdown = function () {
                _super.prototype.shutdown.call(this);
                this.spine.destroy(true);
                this.background.destroy(true);
                this.tiles.forEach(function (item) {
                    item.destroy(true);
                });
                this.gradientBitmap.destroy();
                this.gradient.destroy(true);
                this.logo.destroy(true);
                this.balls.forEach(function (item) {
                    item.destroy(true);
                });
                this.spine = null;
                this.playButton = null;
                this.background = null;
                this.gradientBitmap = null;
                this.gradient = null;
                this.logo = null;
                this.tiles = null;
                this.balls = null;
                this.game.scale.onSizeChange.remove(this.resize, this);
                this.game.load.onLoadStart.remove(this.onPreloadStart, this);
                this.game.load.onFileComplete.remove(this.onPreloadedFile, this);
                this.game.load.onLoadComplete.remove(this.onPreloadEnd, this);
                this.game.state.remove(SplashScreen.Preloader.Name);
                this.game.state.remove(SplashScreen.SplashPreloader.Name);
                this.game.state.remove(this.name);
            };
            return Yepi;
        }(Phaser.State));
        Yepi.Name = 'yepiSplashScreen';
        Yepi.IdealWidth = 463;
        Yepi.MaxDots = 3;
        SplashScreen.Yepi = Yepi;
    })(SplashScreen = Fabrique.SplashScreen || (Fabrique.SplashScreen = {}));
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var list = null;
    var Sld = (function () {
        function Sld() {
        }
        Sld.has = function (domain) {
            var tldOffset = domain.lastIndexOf('.');
            if (tldOffset <= 0 || tldOffset >= (domain.length - 1)) {
                return false;
            }
            var sldOffset = domain.lastIndexOf('.', tldOffset - 1);
            if (sldOffset <= 0 || sldOffset >= (tldOffset - 1)) {
                return false;
            }
            var sldList = list[domain.slice(tldOffset + 1)];
            if (!sldList) {
                return false;
            }
            return sldList.indexOf(' ' + domain.slice(sldOffset + 1, tldOffset) + ' ') >= 0;
        };
        Sld.is = function (domain) {
            var tldOffset = domain.lastIndexOf('.');
            if (tldOffset <= 0 || tldOffset >= (domain.length - 1)) {
                return false;
            }
            var sldOffset = domain.lastIndexOf('.', tldOffset - 1);
            if (sldOffset >= 0) {
                return false;
            }
            var sldList = list[domain.slice(tldOffset + 1)];
            if (!sldList) {
                return false;
            }
            return sldList.indexOf(' ' + domain.slice(0, tldOffset) + ' ') >= 0;
        };
        Sld.get = function (domain) {
            var tldOffset = domain.lastIndexOf('.');
            if (tldOffset <= 0 || tldOffset >= (domain.length - 1)) {
                return null;
            }
            var sldOffset = domain.lastIndexOf('.', tldOffset - 1);
            if (sldOffset <= 0 || sldOffset >= (tldOffset - 1)) {
                return null;
            }
            var sldList = list[domain.slice(tldOffset + 1)];
            if (!sldList) {
                return null;
            }
            if (sldList.indexOf(' ' + domain.slice(sldOffset + 1, tldOffset) + ' ') < 0) {
                return null;
            }
            return domain.slice(sldOffset + 1);
        };
        return Sld;
    }());
    var Domain = (function () {
        function Domain() {
        }
        Domain.setList = function (newList) {
            list = newList || {};
        };
        Domain.getDomain = function (host) {
            if (null === list) {
                return null;
            }
            var t = host.match(/\./g);
            if (t && t.length < 2) {
                return host;
            }
            var end = host.length - this.getTld(host).length - 1;
            end = host.lastIndexOf('.', end - 1) + 1;
            return host.substring(end) || '';
        };
        Domain.getTld = function (host) {
            if (null === list) {
                return null;
            }
            var pos = host.lastIndexOf('.');
            var tld = host.substring(pos + 1);
            if (list[tld.toLowerCase()]) {
                return Sld.get(host) || tld;
            }
            return tld;
        };
        return Domain;
    }());
    Domain.KEY = 'Domains';
    Fabrique.Domain = Domain;
})(Fabrique || (Fabrique = {}));
var Fabrique;
(function (Fabrique) {
    var Utils = (function () {
        function Utils() {
        }
        Utils.getSourceSite = function (forceLocal) {
            if (forceLocal === void 0) { forceLocal = false; }
            var host = document.referrer || window.location.host;
            if (forceLocal) {
                host = window.location.host;
            }
            if (host.indexOf('embed.gamedistribution.com') !== -1 && window.location.search.indexOf('gd_sdk_referrer_url') !== -1) {
                host = Utils.getUrlParameter('gd_sdk_referrer_url') || host;
            }
            host = decodeURIComponent(host);
            if (Fabrique.Branding.isBild()) {
                return 'bildspielt.de';
            }
            if (Fabrique.Branding.isBip()) {
                return 'bipgaming.com';
            }
            if (Fabrique.Branding.isSpil()) {
                host = Utils.getReferrer(host);
            }
            if (host.indexOf("://") > -1) {
                host = host.split('/')[2];
            }
            else {
                host = host.split('/')[0];
            }
            host = host.split(':')[0];
            var newHost = Fabrique.Domain.getDomain(host);
            if (newHost !== null) {
                return newHost;
            }
            if (host.split('.').length === 3) {
                host = host.substr(host.indexOf('.') + 1);
            }
            return host;
        };
        Utils.getBrandingDomain = function () {
            if (window.hasOwnProperty('fbrqBD') && window.fbrqBD in Fabrique.BrandingDomain) {
                return window.fbrqBD;
            }
            if (Fabrique.SplashScreen.Preloader.SPLASH_OVERRIDE !== false) {
                return Fabrique.SplashScreen.Preloader.SPLASH_OVERRIDE;
            }
            var source = Utils.getSourceSite();
            if (Fabrique.Branding.isAdmeen()) {
                return Fabrique.BrandingDomain.Admeen;
            }
            if (Fabrique.Branding.isPlaycellApp() || Fabrique.Branding.isBip()) {
                return Fabrique.BrandingDomain.PlayCell;
            }
            switch (source) {
                case 'spele.nl':
                    return Fabrique.BrandingDomain.Spele;
                case 'yepi.com':
                    return Fabrique.BrandingDomain.Yepi;
                case 'oyunskor.com':
                case 'barbioyunu.com.tr':
                case 'bebekoyunu.com.tr':
                case 'oyunkolu.com':
                case 'oyungemisi.com':
                case 'oyunlar1.com':
                case 'oyunkuzusu.com':
                case 'kraloyun.com':
                case 'rekoroyun.com':
                case 'oyundedem.com':
                case 'oyunoyna.com':
                case 'pastaoyunu.com.tr':
                case 'playcell.com':
                    return Fabrique.BrandingDomain.PlayCell;
                case 'gamecell.com':
                    return Fabrique.BrandingDomain.GameCell;
                case 'playxl.com':
                    return Fabrique.BrandingDomain.Admeen;
                default:
                case 'kizi.com':
                    return Fabrique.BrandingDomain.Kizi;
                case 'bildspielt.de':
                    return Fabrique.BrandingDomain.Bild;
                case 'funnygames.nl':
                    return Fabrique.BrandingDomain.Funnygames;
            }
        };
        Utils.getReferrer = function (host) {
            if (host.indexOf('?ref=') !== -1) {
                return host.substr(host.indexOf('?ref=') + 5);
            }
            return host;
        };
        Utils.inIframe = function () {
            try {
                return window.self !== window.top;
            }
            catch (e) {
                return true;
            }
        };
        Utils.getDomain = function (uri) {
            var parser = document.createElement('a');
            parser.href = uri;
            return parser.origin;
        };
        Utils.isOnDevice = function (game) {
            if (game.device.cordova || game.device.crosswalk) {
                return !(/(gamedistribution\.com)/.test(window.location.hostname));
            }
            return false;
        };
        Utils.isTc = function () {
            return /(teamcity\.azerdev\.com)/.test(window.location.host);
        };
        Utils.getRandomRange = function (min, max) {
            return Math.random() * (max - min) + min | 0;
        };
        Utils.getUrlParameter = function (name) {
            name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
            var regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
            var results = regex.exec(location.search);
            return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
        };
        Utils.intTimeToString = function (time) {
            var hours = Math.floor(time / 3600);
            var minutes = Math.floor((time % 3600) / 60);
            var seconds = time % 60;
            var s_hours = (hours < 10) ? '0' + hours : hours.toString();
            var s_minutes = (minutes < 10) ? '0' + minutes : minutes.toString();
            var s_seconds = (seconds < 10) ? '0' + seconds : seconds.toString();
            return s_hours + ':' + s_minutes + ':' + s_seconds;
        };
        Utils.registerAudioUnlocker = function (game) {
            if (game.input.touch && typeof game.input.touch.addTouchLockCallback !== 'function') {
                return;
            }
            if (game.device.android && game.device.chrome && game.device.chromeVersion >= 55) {
                game.sound.touchLocked = true;
                game.input.touch.addTouchLockCallback(function () {
                    if (this.noAudio || !this.touchLocked || this._unlockSource !== null) {
                        return true;
                    }
                    if (this.usingWebAudio) {
                        var buffer = this.context.createBuffer(1, 1, 22050);
                        this._unlockSource = this.context.createBufferSource();
                        this._unlockSource.buffer = buffer;
                        this._unlockSource.connect(this.context.destination);
                        if (this._unlockSource.start === undefined) {
                            this._unlockSource.noteOn(0);
                        }
                        else {
                            this._unlockSource.start(0);
                        }
                        if (this._unlockSource.context.state === 'suspended') {
                            this._unlockSource.context.resume();
                        }
                    }
                    return true;
                }, game.sound, true);
            }
        };
        return Utils;
    }());
    Utils.ASSET_LOCATION = 'https://cdn.fbrq.io/@azerion/splash/assets/';
    Fabrique.Utils = Utils;
})(Fabrique || (Fabrique = {}));
//# sourceMappingURL=splash.js.map
/*!
 * ga-javascript-sdk - version 2.1.2 
 * Unofficial JavaScript SDK for GameAnalytics, REST API v2 version
 *
 * Orange Games
 * Build at 01-10-2018
 * Released under MIT License 
 */

var CryptoJS=CryptoJS||function(a,b){var c={},d=c.lib={},e=function(){},f=d.Base={extend:function(a){e.prototype=this;var b=new e;return a&&b.mixIn(a),b.hasOwnProperty("init")||(b.init=function(){b.$super.init.apply(this,arguments)}),b.init.prototype=b,b.$super=this,b},create:function(){var a=this.extend();return a.init.apply(a,arguments),a},init:function(){},mixIn:function(a){for(var b in a)a.hasOwnProperty(b)&&(this[b]=a[b]);a.hasOwnProperty("toString")&&(this.toString=a.toString)},clone:function(){return this.init.prototype.extend(this)}},g=d.WordArray=f.extend({init:function(a,c){a=this.words=a||[],this.sigBytes=c!=b?c:4*a.length},toString:function(a){return(a||i).stringify(this)},concat:function(a){var b=this.words,c=a.words,d=this.sigBytes;if(a=a.sigBytes,this.clamp(),d%4)for(var e=0;e<a;e++)b[d+e>>>2]|=(c[e>>>2]>>>24-e%4*8&255)<<24-(d+e)%4*8;else if(65535<c.length)for(e=0;e<a;e+=4)b[d+e>>>2]=c[e>>>2];else b.push.apply(b,c);return this.sigBytes+=a,this},clamp:function(){var b=this.words,c=this.sigBytes;b[c>>>2]&=4294967295<<32-c%4*8,b.length=a.ceil(c/4)},clone:function(){var a=f.clone.call(this);return a.words=this.words.slice(0),a},random:function(b){for(var c=[],d=0;d<b;d+=4)c.push(4294967296*a.random()|0);return new g.init(c,b)}}),h=c.enc={},i=h.Hex={stringify:function(a){var b=a.words;a=a.sigBytes;for(var c=[],d=0;d<a;d++){var e=b[d>>>2]>>>24-d%4*8&255;c.push((e>>>4).toString(16)),c.push((15&e).toString(16))}return c.join("")},parse:function(a){for(var b=a.length,c=[],d=0;d<b;d+=2)c[d>>>3]|=parseInt(a.substr(d,2),16)<<24-d%8*4;return new g.init(c,b/2)}},j=h.Latin1={stringify:function(a){var b=a.words;a=a.sigBytes;for(var c=[],d=0;d<a;d++)c.push(String.fromCharCode(b[d>>>2]>>>24-d%4*8&255));return c.join("")},parse:function(a){for(var b=a.length,c=[],d=0;d<b;d++)c[d>>>2]|=(255&a.charCodeAt(d))<<24-d%4*8;return new g.init(c,b)}},k=h.Utf8={stringify:function(a){try{return decodeURIComponent(escape(j.stringify(a)))}catch(a){throw Error("Malformed UTF-8 data")}},parse:function(a){return j.parse(unescape(encodeURIComponent(a)))}},l=d.BufferedBlockAlgorithm=f.extend({reset:function(){this._data=new g.init,this._nDataBytes=0},_append:function(a){"string"==typeof a&&(a=k.parse(a)),this._data.concat(a),this._nDataBytes+=a.sigBytes},_process:function(b){var c=this._data,d=c.words,e=c.sigBytes,f=this.blockSize,h=e/(4*f),h=b?a.ceil(h):a.max((0|h)-this._minBufferSize,0);if(b=h*f,e=a.min(4*b,e),b){for(var i=0;i<b;i+=f)this._doProcessBlock(d,i);i=d.splice(0,b),c.sigBytes-=e}return new g.init(i,e)},clone:function(){var a=f.clone.call(this);return a._data=this._data.clone(),a},_minBufferSize:0});d.Hasher=l.extend({cfg:f.extend(),init:function(a){this.cfg=this.cfg.extend(a),this.reset()},reset:function(){l.reset.call(this),this._doReset()},update:function(a){return this._append(a),this._process(),this},finalize:function(a){return a&&this._append(a),this._doFinalize()},blockSize:16,_createHelper:function(a){return function(b,c){return new a.init(c).finalize(b)}},_createHmacHelper:function(a){return function(b,c){return new m.HMAC.init(a,c).finalize(b)}}});var m=c.algo={};return c}(Math);!function(a){for(var b=CryptoJS,c=b.lib,d=c.WordArray,e=c.Hasher,c=b.algo,f=[],g=[],h=function(a){return 4294967296*(a-(0|a))|0},i=2,j=0;64>j;){var k;a:{k=i;for(var l=a.sqrt(k),m=2;m<=l;m++)if(!(k%m)){k=!1;break a}k=!0}k&&(8>j&&(f[j]=h(a.pow(i,.5))),g[j]=h(a.pow(i,1/3)),j++),i++}var n=[],c=c.SHA256=e.extend({_doReset:function(){this._hash=new d.init(f.slice(0))},_doProcessBlock:function(a,b){for(var c=this._hash.words,d=c[0],e=c[1],f=c[2],h=c[3],i=c[4],j=c[5],k=c[6],l=c[7],m=0;64>m;m++){if(16>m)n[m]=0|a[b+m];else{var o=n[m-15],p=n[m-2];n[m]=((o<<25|o>>>7)^(o<<14|o>>>18)^o>>>3)+n[m-7]+((p<<15|p>>>17)^(p<<13|p>>>19)^p>>>10)+n[m-16]}o=l+((i<<26|i>>>6)^(i<<21|i>>>11)^(i<<7|i>>>25))+(i&j^~i&k)+g[m]+n[m],p=((d<<30|d>>>2)^(d<<19|d>>>13)^(d<<10|d>>>22))+(d&e^d&f^e&f),l=k,k=j,j=i,i=h+o|0,h=f,f=e,e=d,d=o+p|0}c[0]=c[0]+d|0,c[1]=c[1]+e|0,c[2]=c[2]+f|0,c[3]=c[3]+h|0,c[4]=c[4]+i|0,c[5]=c[5]+j|0,c[6]=c[6]+k|0,c[7]=c[7]+l|0},_doFinalize:function(){var b=this._data,c=b.words,d=8*this._nDataBytes,e=8*b.sigBytes;return c[e>>>5]|=128<<24-e%32,c[14+(e+64>>>9<<4)]=a.floor(d/4294967296),c[15+(e+64>>>9<<4)]=d,b.sigBytes=4*c.length,this._process(),this._hash},clone:function(){var a=e.clone.call(this);return a._hash=this._hash.clone(),a}});b.SHA256=e._createHelper(c),b.HmacSHA256=e._createHmacHelper(c)}(Math),function(){var a=CryptoJS,b=a.enc.Utf8;a.algo.HMAC=a.lib.Base.extend({init:function(a,c){a=this._hasher=new a.init,"string"==typeof c&&(c=b.parse(c));var d=a.blockSize,e=4*d;c.sigBytes>e&&(c=a.finalize(c)),c.clamp();for(var f=this._oKey=c.clone(),g=this._iKey=c.clone(),h=f.words,i=g.words,j=0;j<d;j++)h[j]^=1549556828,i[j]^=909522486;f.sigBytes=g.sigBytes=e,this.reset()},reset:function(){var a=this._hasher;a.reset(),a.update(this._iKey)},update:function(a){return this._hasher.update(a),this},finalize:function(a){var b=this._hasher;return a=b.finalize(a),b.reset(),b.finalize(this._oKey.clone().concat(a))}})}(),function(){var a=CryptoJS,b=a.lib.WordArray;a.enc.Base64={stringify:function(a){var b=a.words,c=a.sigBytes,d=this._map;a.clamp(),a=[];for(var e=0;e<c;e+=3)for(var f=(b[e>>>2]>>>24-e%4*8&255)<<16|(b[e+1>>>2]>>>24-(e+1)%4*8&255)<<8|b[e+2>>>2]>>>24-(e+2)%4*8&255,g=0;4>g&&e+.75*g<c;g++)a.push(d.charAt(f>>>6*(3-g)&63));if(b=d.charAt(64))for(;a.length%4;)a.push(b);return a.join("")},parse:function(a){var c=a.length,d=this._map,e=d.charAt(64);e&&-1!=(e=a.indexOf(e))&&(c=e);for(var e=[],f=0,g=0;g<c;g++)if(g%4){var h=d.indexOf(a.charAt(g-1))<<g%4*2,i=d.indexOf(a.charAt(g))>>>6-g%4*2;e[f>>>2]|=(h|i)<<24-f%4*8,f++}return b.create(e,f)},_map:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="}}();var GA;!function(a){!function(a){a[a.ios=0]="ios",a[a.android=1]="android",a[a.windows=2]="windows",a[a.windows_phone=3]="windows_phone",a[a.blackberry=4]="blackberry",a[a.roku=5]="roku",a[a.tizen=6]="tizen",a[a.nacl=7]="nacl",a[a.mac_osx=8]="mac_osx",a[a.webplayer=9]="webplayer"}(a.Platform||(a.Platform={})),a.Platform,function(a){a[a.male=0]="male",a[a.female=1]="female"}(a.Gender||(a.Gender={})),a.Gender}(GA||(GA={}));var GA;!function(a){!function(a){var b=/^[A-Za-z0-9\\s\\-_\\.\\(\\)\\!\\?]{1,64}:[A-Za-z0-9\\s\\-_\\.\\(\\)\\!\\?]{1,64}$/,c=function(){function a(a,c,d,e,f,g){if(this.category=1,this.transaction_num=0,!a||null===a.match(b))throw new Error("Invalid event_id supplied for BusinessEvent");if(this.event_id=a,this.amount=c,!d||null===d.match(/^[A-Z]{3}$/))throw new Error("Invalid currency supplied for BusinessEvent");if(this.currency=d,this.transaction_num=e,f){if(f.length>32)throw new Error("A too long cart_type was supplied, should be max 32 characters");this.cart_type=f}void 0!==g&&(this.receipt_info=g)}return a}();a.Business=c}(a.Events||(a.Events={}))}(GA||(GA={}));var GA;!function(a){!function(a){var b=/^[A-Za-z0-9\\s\\-_\\.\\(\\)\\!\\?]{1,64}(:[A-Za-z0-9\\s\\-_\\.\\(\\)\\!\\?]{1,64}){0,4}$/,c=function(){function a(a,c){if(this.category=0,null===a.match(b))throw new Error("Invalid event_id supplied for DesignEvent");this.event_id=a,void 0!==c&&(this.value=c)}return a}();a.Design=c}(a.Events||(a.Events={}))}(GA||(GA={}));var GA;!function(a){!function(a){!function(a){a[a.design=0]="design",a[a.business=1]="business",a[a.error=2]="error",a[a.user=3]="user",a[a.session_end=4]="session_end",a[a.progression=5]="progression",a[a.resource=6]="resource"}(a.Category||(a.Category={})),a.Category}(a.Events||(a.Events={}))}(GA||(GA={}));var GA;!function(a){!function(a){!function(a){a[a.debug=0]="debug",a[a.info=1]="info",a[a.warning=2]="warning",a[a.error=3]="error",a[a.critical=4]="critical"}(a.ErrorSeverity||(a.ErrorSeverity={}));var b=a.ErrorSeverity,c=function(){function a(a,c){this.category=2,this.message="",this.severity=b[a],void 0!==c&&(this.message=c.substr(0,8192))}return a}();a.Exception=c}(a.Events||(a.Events={}))}(GA||(GA={}));var GA;!function(a){!function(a){var b=function(){function a(){}return a}();a.InitResponse=b;var c=function(){function a(a){this.data=a}return a.prototype.toString=function(){return JSON.stringify(this.data)},a}();a.Init=c}(a.Events||(a.Events={}))}(GA||(GA={}));var GA;!function(a){!function(a){var b=/^(Start|Fail|Complete):[A-Za-z0-9\\s\\-_\\.\\(\\)\\!\\?]{1,64}(:[A-Za-z0-9\\s\\-_\\.\\(\\)\\!\\?]{1,64}){0,2}$/,c=function(){function a(a,c,d){if(this.category=5,null===a.match(b))throw new Error("Invalid event_id supplied for ProgressionEvent");this.event_id=a,void 0!==c&&(this.attempt_num=c),void 0!==d&&(this.score=d)}return a}();a.Progression=c}(a.Events||(a.Events={}))}(GA||(GA={}));var GA;!function(a){!function(a){var b=/^(Sink|Source):[A-Za-z]{1,64}:[A-Za-z0-9\\s\\-_\\.\\(\\)\\!\\?]{1,64}:[A-Za-z0-9\\s\\-_\\.\\(\\)\\!\\?]{1,64}/,c=function(){function a(a,c){if(this.category=6,null===a.match(b))throw new Error("Invalid event_id supplied for ResourceEvent");this.event_id=a,this.amount=c}return a}();a.Resource=c}(a.Events||(a.Events={}))}(GA||(GA={}));var GA;!function(a){!function(a){var b=function(){function a(a){this.category=4,this.length=0,this.length=a}return a}();a.SessionEnd=b}(a.Events||(a.Events={}))}(GA||(GA={}));var GA;!function(a){!function(a){var b=function(){function a(){this.category=3}return a}();a.User=b}(a.Events||(a.Events={}))}(GA||(GA={}));var GA;!function(a){function b(){return null===c.instance&&(c.instance=new c),c.instance}a.getInstance=b;var c=function(){function b(){this.sessionId=a.Utils.createUniqueId(),this.messageQueue=new a.Utils.MessageQueue,this.enabled=!1,this.initProcessed=!1,this.timeoutId=0,this.timeOffset=0}return b.prototype.init=function(c,d,e,f){var g=this;if(null===b.instance)throw new Error("No instance Available!");this.gameKey=c,this.secretKey=d,this.build=e,this.user=f,this.incrementSessionNum(f);var h=new a.Events.Init(a.Utils.getBaseAnnotations());return this.sendEvent(h.toString(),"init",function(a){g.initProcessed=!0,!0===a.enabled&&(g.enabled=!0,g.timeOffset=(Date.now()/1e3|0)-a.server_ts)}),this.scheduleSendData(b.SCHEDULE_TIME),window.addEventListener("beforeunload",function(){g.sendData()}),this},b.prototype.incrementSessionNum=function(b){var c=a.Utils.LocalStorage.getItem(b.user_id);c?a.Utils.LocalStorage.setItem(b.user_id,(parseInt(c)+1).toString()):(c="1",a.Utils.LocalStorage.setItem(b.user_id,c))},b.prototype.addEvent=function(c){if(null===b.instance)throw new Error("No instance Available!");var d=new a.Utils.Message(c,a.Utils.getDefaultAnnotations(this.user,this.sessionId,this.build,this.timeOffset));return this.messageQueue.push(d),this},b.prototype.sendData=function(){if(!1===this.initProcessed)return this.scheduleSendData(1e3),this;if(!1===this.enabled)return this;if(null===b.instance)throw new Error("No instance Available!");for(var a=[],c="";this.messageQueue.length>0;){var d=this.messageQueue.pop();a.push(d.data)}if(0===a.length)return this.scheduleSendData(b.SCHEDULE_TIME),this;try{c=JSON.stringify(a)}catch(a){}return this.sendEvent(c,"events"),this.scheduleSendData(b.SCHEDULE_TIME),this},b.prototype.scheduleSendData=function(a){var b=this;clearTimeout(this.timeoutId),this.timeoutId=setTimeout(function(){b.sendData()},a)},b.prototype.sendEvent=function(c,d,e){if(void 0===e&&(e=null),null===b.instance&&null===this.gameKey)throw new Error("No instance Available!");if(!(c.length<1)){var f=CryptoJS.HmacSHA256(c,this.secretKey),g=CryptoJS.enc.Base64.stringify(f),h=b.API_URL+this.gameKey+"/"+d;a.Utils.postRequest(h,c,g,function(a){if(!1===a.success&&window.console&&console.log(a.message),null!=e){var b="";try{b=JSON.parse(a.message)}catch(a){}e(b)}})}},b.SCHEDULE_TIME=15e3,b.SDK_VERSION="rest api v2",b.API_URL=("https:"===document.location.protocol?"https":"http")+"://api.gameanalytics.com/v2/",b.instance=null,b}();a.GameAnalytics=c}(GA||(GA={}));var GA;!function(a){var b=function(){function b(b,c,d,e){if(this.user_id="",b)this.user_id=b;else{var f=a.Utils.LocalStorage.getItem("user");this.user_id=f||a.Utils.createUniqueUserId()}c&&c.length>0&&(this.facebook_id=c,this.user_id=c),a.Utils.LocalStorage.setItem("user",this.user_id),1!==d&&0!==d||(this.gender=d),e&&e.toString().match(/^[0-9]{4}$/gi)&&(this.birth_year=e)}return b}();a.User=b}(GA||(GA={}));var GA;!function(a){!function(b){function c(b,c,d,f){var g={sdk_version:a.GameAnalytics.SDK_VERSION,platform:a.Platform[2],os_version:a.Platform[2]+" 8",device:"unknown",v:2,user_id:b.user_id,client_ts:(Date.now()/1e3|0)+f,manufacturer:"unknown",session_id:c,session_num:e(b.user_id),build:d};b.facebook_id&&(g.facebook_id=b.facebook_id),0!==b.gender&&1!==b.gender||(g.gender=a.Gender[b.gender]),b.birth_year&&(g.birth_year=b.birth_year);var h=navigator.userAgent;return h.match(/iPad|iPod|iPhone/i)?(g.platform=a.Platform[0],g.device=h.match(/iPad|iPod|iPhone/i)[0],g.manufacturer="Apple",g.os_version=a.Platform[0]+" "+h.match(/OS (\b[0-9]+_[0-9]+(?:_[0-9]+)?\b)/)[1].replace(/_/gi,".")):h.match(/Android/i)?(g.platform=a.Platform[1],g.device=h.match(/Mobile/i)?"Phone":"Tablet",g.os_version=a.Platform[1],/Firefox/i.test(h)||(g.os_version+=" "+h.match(/Android (\d+(?:\.\d+)*);/)[1])):h.match(/Windows Phone/i)&&(g.platform=a.Platform[2],g.device="Windows Phone",g.os_version=a.Platform[2]+" "+h.match(/Phone (\d+(?:\.\d+)+);/)[1]),g}function d(){var b={sdk_version:a.GameAnalytics.SDK_VERSION,platform:"unknown",os_version:"unknown"},c=navigator.userAgent;return c.match(/iPad|iPod|iPhone/i)?(b.platform=a.Platform[0],b.os_version=a.Platform[0]+" "+c.match(/OS (\b[0-9]+_[0-9]+(?:_[0-9]+)?\b)/)[1].replace(/_/gi,".")):c.match(/Android/i)?(b.platform=a.Platform[1],b.os_version=a.Platform[1],/Firefox/i.test(c)||(b.os_version+=" "+c.match(/Android (\d+(?:\.\d+)*);/)[1])):c.match(/Windows Phone/i)&&(b.platform=a.Platform[2],b.os_version=a.Platform[2]+" "+c.match(/Phone (\d+(?:\.\d+)+);/)[1]),b}function e(a){var c=b.LocalStorage.getItem(a);return c?parseInt(c):1}b.getDefaultAnnotations=c,b.getBaseAnnotations=d}(a.Utils||(a.Utils={}))}(GA||(GA={}));var GA;!function(a){!function(a){var b=function(){function a(){}return a.getItem=function(b){if(a.Available)return localStorage.getItem(a.CacheKey+b)},a.setItem=function(b,c){a.Available&&localStorage.setItem(a.CacheKey+b,c)},a.Available=!1,a.CacheKey="GA:",a}();a.LocalStorage=b;try{"object"==typeof localStorage&&(localStorage.setItem("testingLocalStorage","yes"),localStorage.removeItem("testingLocalStorage"),b.Available=!0)}catch(a){}}(a.Utils||(a.Utils={}))}(GA||(GA={}));var GA;!function(a){!function(b){var c=function(){function b(a,b){this.event=a,this.annotations=b}return Object.defineProperty(b.prototype,"data",{get:function(){for(var b in this.event)this.event.hasOwnProperty(b)&&(this.annotations[b]="category"===b?a.Events.Category[this.event[b]]:this.event[b]);return this.annotations},enumerable:!0,configurable:!0}),b}();b.Message=c}(a.Utils||(a.Utils={}))}(GA||(GA={}));var GA;!function(a){!function(a){var b=function(){function a(){this.queue=[],this.load()}return a.prototype.push=function(a){this.queue.push(a)},a.prototype.pop=function(){return this.queue.pop()},Object.defineProperty(a.prototype,"length",{get:function(){return this.queue.length},enumerable:!0,configurable:!0}),a.prototype.save=function(){},a.prototype.load=function(){},a}();a.MessageQueue=b}(a.Utils||(a.Utils={}))}(GA||(GA={}));var GA;!function(a){!function(a){function b(a,b,c,d){var e;if(!window.XMLHttpRequest)return void d({success:!1,message:"Error: Unable to send request, XMLHttpRequest not supported"});e=new XMLHttpRequest,e.onreadystatechange=function(){4==e.readyState&&(200===e.status?d({success:!0,message:e.responseText}):e.status>0&&d({success:!1,message:"Error: There was a problem with the request: status "+e.status}))};try{e.open("POST",a,!0),e.setRequestHeader("Authorization",c),e.setRequestHeader("Content-Type","application/json"),e.send(b)}catch(a){d({success:!1,message:"Error: Unable to send request, CORS not allowed."})}}var c=function(){function a(){this.success=!1,this.message=""}return a}();a.Response=c,a.postRequest=b}(a.Utils||(a.Utils={}))}(GA||(GA={}));var GA;!function(a){!function(a){function b(){return"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(a){var b=16*Math.random()|0;return("x"==a?b:3&b|8).toString(16)})}function c(){return b()}a.createUniqueId=b,a.createUniqueUserId=c}(a.Utils||(a.Utils={}))}(GA||(GA={}));