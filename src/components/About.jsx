import React from "react";

function About() {
    const inputContainerStyle = {
        display: "d-flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "12px",
        marginBottom: "20px"
    };

    const inputStyle = {
        width: "300px",
        height: "30px",
        padding: "4px 8px",
        fontSize: "14px"
    };

    const buttonStyle = {
        padding: "8px 16px",
        backgroundColor: "black",
        color: "white",
        fontSize: "15px",
        fontWeight: "bold",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        height: "38px"
    };

    return (
        <>
            <div style={inputContainerStyle} >
                <input type="text" placeholder="Type the question you want to ask" style={inputStyle} />
                <button style={buttonStyle}>Post</button>
            </div>
            <div>
            <h2>Frequently Asked Questions</h2>
            <h3>What Is the Best Way to Lose Fat?</h3>

            <p>Honestly, there is no “best” way to lose fat, but doing things that stimulate
                many of your body’s muscles groups and include weights will shred more calories per minute than doing activities with no weight-bearing.

                It’s important to note that things like strength training and endurance exercises have
                both been proven to decrease percentage of body fat; but aerobic exercises, as it turns out,
                has a greater effect on fat loss than strength straining.

                The takeaway being that, doing both types of exercises is bound to result in more fat loss than either exercise alone.
                So if you’re looking to lose fat, compose a regiment of both endurance and strength exercises, do it consistently,
                and you should start seeing results soon enough.</p>

            <h3>If I Lift Weights, Will I Get Bigger Muscles?</h3>
            <p>The three things that matter most in attaining hypertrophy, meaning your muscles getting bigger, are:
                genetics, training intensity, and your gender.

                Genetics comes into play because of the different types of muscle fibers.
                People who have fast - twitch fiber acquire muscles with more ease than people with predominantly slow - twitch muscle fibers.

                As far as gender goes, males tend to acquire more muscles than female counterparts,
                mainly due to the testosterone and other sex hormones that come into play with influencing protein metabolism.</p>

            <h3>How Do I Get a Flat Stomach ?</h3>
            <p>Perhaps THE most common of the gym questions.Once again, genetics come into play in determining whether or not you can achieve a “six - pack.”
                Given that fact, two exercise types definitely help in getting that flatness.The two types are, strength training and cardiovascular exercising.

                What we see as a six pack is really the abdominal muscle group growing through the fat and making it self visible,
                as with any other muscle, it can go through hypertrophy.

                The reason it’s so hard to attain a six - pack abdominal aesthetic is because the abdominal muscles are located in an area of the body that
                contains the most fat.

                So that is why, in order for our abdominal muscles to cut through the fat and gain definition,
                we must incorporate cardiovascular exercises with strength training and decrease the body fat altogether.</p>

            <h3>Should I Do Cardio First or Weight Training First ?</h3>
            <p>This depends on what your goals are.If your goal is increase endurance or simply to lose weight / fat,
                then performing cardio first and then strength training is the way to go.

                If getting bigger, attaining more muscle, is your goal, then you are better off performing the strength training first.
                If you’re looking to do both, alternating the type of workout you do first will help you get better results.

                Ultimately, the important thing to note is that as of right now, there is no research that supports the notion that
                doing cardio right before strength training will increase the amount of fat used and therefore burned during the strength training workout,
                and also vice versa.

                So focus on your goals, and do the most important type of workout first that complements your ultimate fitness goal.</p>

            <h3>Do I Need to Take Dietary Supplements ?</h3>
            <p>The million dollar gym question.Truthfully, as humans, ideally we should not need to take dietary supplement unless we have vitamin
                deficiency and / or do not eat a balanced diet filled with the nutrients we need on a daily basis.

                So, yes and no is the answer.If you have a sound diet and you take in all the nutrients necessary on a daily basis,
                which very few people actually do, then you will be fine.

                But supplements can and do help fill that nutrient void that most of us have on a daily basis.
                It is not recommended to rely solely on supplements for your daily nutrition intake,
                but rather they should be used exactly as their name suggests, as a supplementation to our diets.

                In addition to this, the supplement industry as a whole has so many products and marketing schemes that it can be
                over bearing for one person to tackle on their own.</p>

            <h3>What Is My Target Heart Rate ?</h3>
            <p>If your goal is to increase aerobic endurance, then you’re looking at a target heart rate of 65 to 80 % of your HRmax.
                During interval training, however, which is primarily focusing on bettering cardio performance,
                you’re looking at a target heart rate of 80 % or HRmax or greater.

                A good way of predicting the HRmax is by measuring your heart rate while maxing out during an exercise,
                or by subtracting your age from 220. How you feel during HRmax is also important,
                because not everyone’s body responds the same to maximum exercise tests.</p>

            <h3>What Is the Difference Between Weight Machines and Free Weights ?</h3>
            <p> Long story short, weight machine use a thing called variable resistance,
                while free weights keep the resistance on your muscles all the way throughout the range of motion;
                excluding the resistance caused by gravity from the equation.

                The big difference between the two is that when you’re exercising using free weights you are exercising in a three - dimensional world,
                but when you are using the machines it is one dimensional because your actions are guided by the machine;
                you only use muscles that the machine is designed to train.

                Meaning, with free weights you are using many more muscles to maintain and sustain balance throughout the exercise.
                If you are new to weight lifting, use the machines first and then progress into free weights to level up.</p>

            <h3>Why Are My Muscles Sore After a Workout ?</h3>
            <p>Soreness timeline: intense during the first 24 hours after exercising, peaks throughout the next 48 hours post - exercise,
                and goes away within five - to - seven days after the workout.As you adapt to your training load, you will be less sore going forward.

                Muscle soreness is a result of high force production.Typically this happens when an exercise is new,
                meaning you have been lazy and did not work out in a long time, have not trained this particular muscle group,
                or simply because you are using more weight than you usually do.

                Furthermore, there is a thing called delayed onset muscle soreness, and it is cause mainly when you are lowering a weight,
                and thereby performing eccentric muscle contractions, or lengthening of your muscle.

                Medical terminology aside, lowering weights and lengthening your muscles in that way result in more soreness than
                holding weights steady and / or lifting them up.</p>

            <h3>What Can I do to Ease the Muscle Soreness Pain ?</h3>
            <p>There are some things you can do to help relieve muscle soreness.Remedies can include:
                <ul>
                    <li>Stretching, but gently</li>
                    <li>Massaging your muscles</li>
                    <li>Reduce inflammation by icing your muscles</li>
                    <li>Stimulate blood flow to the muscles by applying heat on them</li>
                    <li>Give your muscles proper rest</li>
                </ul>
            </p>
            <h3>Is Cardio or Strength Training Better for Weight Loss?</h3>
            <p>Both are important. Cardio burns calories, while strength training builds muscle, which increases your resting metabolic rate.
                A combination of both is most effective for fat loss and long-term health. Don’t skip strength training if your goal is
                to lose weight—it helps shape your body and prevent muscle loss.</p>
            </div>
        </>
    );
}

export default About;