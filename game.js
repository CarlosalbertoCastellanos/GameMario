const config = {
  type: Phaser.AUTO,
  width: 256,
  height: 244,
  backgroundColor: "#049cd8",
  parent: "game",
  physics: {
    default: "arcade",
    arcade: {
      gravity: { y: 300 },
      debug: false,
    },
  },
  scene: {
    preload: preload,
    create: create,
    update: update,
  },
};

new Phaser.Game(config);

function preload() {
  this.load.image("cloud1", "assets/scenery/overworld/cloud1.png");

  this.load.image("floorbicks", "assets/scenery/overworld/floorbricks.png");

  this.load.spritesheet("mario", "assets/entities/mario.png", {
    frameWidth: 18,
    frameHeight: 16,
  });
}
function create() {
  this.add.image(100, 50, "cloud1").setOrigin(0.5, 0.5).setScale(0.15);

  // this.mario = this.add.sprite(50, 200, "mario").setOrigin(0, 1);

  this.floor = this.physics.add.staticGroup();

  this.floor
    .create(0, config.height - 16, "floorbicks")
    .setOrigin(0, 0.5)
    .refreshBody();

  this.floor
    .create(150, config.height - 16, "floorbicks")
    .setOrigin(0, 0.5)
    .refreshBody();

  this.mario = this.physics.add
    .sprite(50, 100, "mario")
    .setOrigin(0, 1)
    .setCollideWorldBounds(true)
    .setGravityY(300);

  this.physics.add.collider(this.mario, this.floor);

  this.anims.create({
    key: "mario-walk",
    frames: this.anims.generateFrameNumbers("mario", { start: 3, end: 2 }),
    repeat: -1,
  });

  this.anims.create({
    key: "mario-idle",
    frames: [{ key: "mario", frame: 0 }],
  });

  this.anims.create({
    key: "mario-jump",
    frames: [{ key: "mario", frame: 5 }],
  });

  this.anims.create({
    key: "mario-fall",
    frames: [{ key: "mario", frame: 6 }],
  });

  this.keys = this.input.keyboard.createCursorKeys();
}

function update() {
  if (this.keys.left.isDown) {
    this.mario.x -= 2;
    this.mario.anims.play("mario-walk", true);
    this.mario.flipX = true;
  } else if (this.keys.right.isDown) {
    this.mario.x += 1;
    this.mario.anims.play("mario-walk", true);
    this.mario.flipX = false;
  } else {
    this.mario.anims.play("mario-idle", true);
  }

  if (this.keys.up.isDown && this.mario.body.touching.down) {
    this.mario.setVelocityY(-300);
    this.mario.anims.play("mario-jump", true);
  } else if (this.keys.down.isDown) {
    this.mario.y += 5;
    this.mario.anims.play("mario-fall", true);
  }
}
